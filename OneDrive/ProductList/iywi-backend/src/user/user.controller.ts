import { UserNotFoundError } from '@error';
import { Controller, Req, UseGuards, Get } from '@nestjs/common';
import { UserProfileResponseDto } from './user.dto';
import { UserService } from './user.service';
import { Api, Roles } from '@decorator';
import { JwtAuthGuard, RolesGuard } from 'src/auth/auth.util';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @UseGuards(RolesGuard, JwtAuthGuard)
  @Roles('user', 'admin')
  @Api({
    isPublic: false,
    verb: 'GET',
    path: 'profile',
    swaggerSuccessResponse: UserProfileResponseDto,
    swaggerRequestErrors: [UserNotFoundError],
  })
  async getProfile(@Req() req: any): Promise<UserProfileResponseDto> {
    const userId: string = req.user.userId;
    const user = await this.userService.getProfile(userId);
    return new UserProfileResponseDto(user);
  }
}
