import { Config } from '@config';
import { OnIntegrationEvent } from '@decorator';
import {
  IntergrationEvent,
  UserSignUpEvent,
  ForgotPasswordEvent,
} from '@events';
import { Injectable } from '@nestjs/common';
import { LogService } from 'src/utils/logger';
import * as nodemailer from 'nodemailer';
import { OrderType, OrderItemType } from 'src/order/order.type';
import { OnEvent } from '@nestjs/event-emitter';
import { FileUploadService } from 'src/shared/file-upload/file-upload.service'; // ADD THIS

export class OrderCreatedEvent {
  constructor(
    public readonly order: OrderType,
    public readonly user: {
      id: string;
      email: string;
      firstName: string;
      lastName: string;
    },
  ) {}
}

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;
  private _logger = new LogService(EmailService.name);

  constructor(
    private readonly fileUploadService: FileUploadService, // INJECT THIS
  ) {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  async sendVerificationEmail(email: string, token: string) {
    await this.handleUserSignUpEvent({
      user: { email, verificationToken: token, firstname: '', lastname: '' },
    } as any);
  }

  async sendResetPasswordEmail(email: string, resetToken: string) {
    await this.handleForgotPasswordEvent({
      user: { email, firstname: '', lastname: '' },
      passwordToken: resetToken,
    } as any);
  }

  async sendEmail(email: string, subject: string, html: string) {
    try {
      const info = await this.transporter.sendMail({
        from: `"Online Store" <${Config.Email.SystemEmail}>`,
        to: email,
        subject,
        html,
      });

      this._logger.log(`Email sent to ${email}: ${info.messageId}`);
      return info;
    } catch (error) {
      this._logger.error('Error sending email:', error);
      throw error;
    }
  }

  @OnIntegrationEvent(IntergrationEvent.UserSignUp)
  async handleUserSignUpEvent(payload: UserSignUpEvent) {
    const { user } = payload;

    const url = `http://localhost:3021/verify-email?token=${user.verificationToken}`;

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; background: #4F46E5; padding: 30px; border-radius: 10px 10px 0 0; color: white;">
          <h1 style="margin: 0;">🛍️ Online Store</h1>
        </div>
        
        <div style="padding: 30px; background: white;">
          <h2 style="color: #333;">Verify Your Email</h2>
          <p>Hi ${user.firstname} ${user.lastname},</p>
          <p>Welcome to Online Store! Please verify your email to start shopping.</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${url}" 
               style="background: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">
              Verify Email
            </a>
          </div>
          
          <p>Or copy this link: ${url}</p>
        </div>
        
        <div style="text-align: center; padding: 20px; background: #f8f9fa;">
          <p style="margin: 0; color: #888;">© 2024 Online Store</p>
        </div>
      </div>
    `;

    await this.sendEmail(user.email, `Verify Your Email - Online Store`, html);
  }

  @OnIntegrationEvent(IntergrationEvent.ForgotPasswordRequest)
  async handleForgotPasswordEvent(payload: ForgotPasswordEvent) {
    const { user, passwordToken } = payload;

    const url = `http://localhost:3021/set-password?token=${passwordToken}`;

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; background: #DC2626; padding: 30px; border-radius: 10px 10px 0 0; color: white;">
          <h1 style="margin: 0;">🔒 Password Reset</h1>
        </div>
        
        <div style="padding: 30px; background: white;">
          <h2 style="color: #333;">Reset Your Password</h2>
          <p>Hi ${user.firstname} ${user.lastname},</p>
          <p>Click the button below to reset your password:</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${url}" 
               style="background: #DC2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">
              Reset Password
            </a>
          </div>
          
          <p>Or copy this link: ${url}</p>
          <p><strong>Note:</strong> This link expires in 1 hour.</p>
        </div>
        
        <div style="text-align: center; padding: 20px; background: #f8f9fa;">
          <p style="margin: 0; color: #888;">© 2024 Online Store</p>
        </div>
      </div>
    `;

    await this.sendEmail(
      user.email,
      `Reset Your Password - Online Store`,
      html,
    );
  }

  @OnEvent('order.created')
  async handleOrderCreatedEvent(payload: OrderCreatedEvent) {
    this._logger.log(
      '🎉 Order created event received, sending confirmation email...',
    );

    try {
      // Fix image URLs before sending email
      const orderWithFixedImages = this.fixOrderImageUrls(payload.order);

      await this.sendOrderConfirmationEmail(
        payload.user.email,
        orderWithFixedImages,
        payload.user,
      );
      this._logger.log(
        `✅ Order confirmation email sent to ${payload.user.email}`,
      );
    } catch (error) {
      this._logger.error('❌ Failed to send order confirmation email:', error);
      throw error;
    }
  }

  async sendOrderConfirmationEmail(email: string, order: OrderType, user: any) {
    if (!order.id) {
      throw new Error('Order ID is undefined');
    }

    // Fix image URLs for email (double ensure)
    const orderWithFixedImages = this.fixOrderImageUrls(order);

    const itemsHtml = orderWithFixedImages.items
      .map(
        (item) => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">
        <img src="${item.image}" alt="${
          item.name
        }" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
      </td>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${
        item.name
      }</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">${
        item.quantity
      }</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">$${item.price.toFixed(
        2,
      )}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">$${item.totalPrice.toFixed(
        2,
      )}</td>
    </tr>
  `,
      )
      .join('');

    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; background: #10B981; padding: 30px; border-radius: 10px 10px 0 0; color: white;">
        <h1 style="margin: 0;">Order Confirmed!</h1>
      </div>
      
      <div style="padding: 30px; background: white;">
        <h2 style="color: #333;">Thank you for your order!</h2>
        <p><strong>Order #:</strong> ${order.id.slice(-8).toUpperCase()}</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <thead>
            <tr style="background: #f8f9fa;">
              <th style="padding: 10px; text-align: left;">Image</th>
              <th style="padding: 10px; text-align: left;">Product</th>
              <th style="padding: 10px; text-align: center;">Qty</th>
              <th style="padding: 10px; text-align: right;">Price</th>
              <th style="padding: 10px; text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
        
        <div style="text-align: right; border-top: 2px solid #eee; padding-top: 20px;">
          <h3 style="color: #333;">Total Amount: $${order.totalAmount.toFixed(
            2,
          )}</h3>
        </div>
        
        <p style="margin-top: 30px; color: #666;">
          Thank you for shopping with us! Your order will be processed shortly.
        </p>
      </div>
      
      <div style="text-align: center; padding: 20px; background: #f8f9fa;">
        <p style="margin: 0; color: #888;">© 2024 Online Store</p>
      </div>
    </div>
    `;

    await this.sendEmail(
      email,
      `Order Confirmation #${order.id.slice(-8).toUpperCase()} - Online Store`,
      html,
    );
  }

  /**
   * Helper method to fix image URLs in order for email
   */
  private fixOrderImageUrls(order: OrderType): OrderType {
    if (order.items && Array.isArray(order.items)) {
      const fixedItems = order.items.map((item) => {
        // Fix the image URL if needed
        const fixedImage =
          item.image && !item.image.startsWith('http')
            ? this.fileUploadService.getImageUrl(item.image)
            : item.image;

        // Return a new OrderItemType instance with the fixed image
        return new OrderItemType({
          productId: item.productId,
          name: item.name,
          price: item.price,
          image: fixedImage,
          quantity: item.quantity,
        });
      });

      // Return a new OrderType instance with the fixed items
      return new OrderType({
        id: order.id,
        userId: order.userId,
        items: fixedItems,
        totalAmount: order.totalAmount,
        status: order.status,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      });
    }
    return order;
  }
}
