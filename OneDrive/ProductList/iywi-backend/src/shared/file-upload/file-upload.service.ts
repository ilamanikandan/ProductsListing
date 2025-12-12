import { Injectable, BadRequestException } from '@nestjs/common';
import { Config } from '@config';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class FileUploadService {
  private readonly uploadPath: string;
  private readonly baseUrl: string;

  constructor() {
    // Set different paths based on environment
    // if (process.env.NODE_ENV === 'production') {
    //   this.uploadPath = '/var/www/uploads/products';
    //   this.baseUrl = 'https://dev-portal.iywco.com';
    // } else {
    this.uploadPath = path.join(process.cwd(), 'uploads', 'products'); // Local path
    this.baseUrl = 'http://localhost:3400'; // Local URL
    //}

    // Ensure upload directory exists
    if (!fs.existsSync(this.uploadPath)) {
      console.log('📁 Creating upload directory:', this.uploadPath);
      fs.mkdirSync(this.uploadPath, { recursive: true });
    }

    // console.log('🔗 File Upload Service initialized:', {
    //   environment: process.env.NODE_ENV,
    //   uploadPath: this.uploadPath,
    //   baseUrl: this.baseUrl
    // });
  }

  async uploadProductImage(file: Express.Multer.File): Promise<string> {
    // Validate file type
    const allowedMimeTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
    ];
    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        'Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed.',
      );
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      throw new BadRequestException('File too large. Maximum size is 5MB.');
    }

    // Generate unique filename
    const fileExtension = path.extname(file.originalname);
    const fileName = `${uuidv4()}${fileExtension}`;
    const filePath = path.join(this.uploadPath, fileName);

    console.log('💾 Saving image to:', filePath);

    // Save file
    await fs.promises.writeFile(filePath, file.buffer);

    // Return just the filename for storage
    console.log('✅ Image saved as:', fileName);
    return fileName;
  }

  getImageUrl(filename: string): string {
    if (!filename) return '';

    // If it's already a full URL, return as is
    if (filename.startsWith('http')) {
      return filename;
    }

    const url = `${this.baseUrl}/uploads/products/${filename}`;
    console.log('🔗 Generated image URL:', url);
    return url;
  }

  getStoredImagePath(filename: string): string {
    return path.join(this.uploadPath, filename);
  }

  async deleteProductImage(filename: string): Promise<void> {
    try {
      if (!filename) return;

      // Extract just the filename if it's a full URL
      const cleanFilename = filename.startsWith('http')
        ? path.basename(filename)
        : filename;

      const filePath = this.getStoredImagePath(cleanFilename);

      console.log('🗑️ Attempting to delete image:', filePath);

      if (fs.existsSync(filePath)) {
        await fs.promises.unlink(filePath);
        console.log('✅ Image deleted successfully:', cleanFilename);
      } else {
        console.log('⚠️ Image file not found for deletion:', filePath);
      }
    } catch (error) {
      console.error('❌ Error deleting image file:', error);
      // Don't throw error here as it shouldn't block the main operation
    }
  }

  // Helper to validate if file exists
  async imageExists(filename: string): Promise<boolean> {
    try {
      if (!filename) return false;

      const cleanFilename = filename.startsWith('http')
        ? path.basename(filename)
        : filename;

      const filePath = this.getStoredImagePath(cleanFilename);
      const exists = fs.existsSync(filePath);

      console.log('🔍 Image exists check:', {
        filename: cleanFilename,
        exists,
      });
      return exists;
    } catch (error) {
      console.error('❌ Error checking image existence:', error);
      return false;
    }
  }
}
