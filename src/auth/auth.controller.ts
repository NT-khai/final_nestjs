import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import {
  Controller,
  Post,
  Get,
  Request,
  UseGuards,
  HttpStatus,
  Body,
} from '@nestjs/common';
import { createUserDto } from './dto/create-user.dto';
import { RoleGuard } from 'src/common/guards/roleGuard.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtGuard, LocalGuard } from 'src/common/guards/local-jwt-Guard.guard';

@Controller('Auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  // Đăng nhập
  @UseGuards(LocalGuard)
  @Post('login')
  async logIn(@Request() req) {
    console.log('xin choa');
    console.log(req);
    console.log(req.body);
    console.log(req.user);
    const token = await this.auth.login(req.user);
    return {
      status: HttpStatus.OK,
      mess: 'dang nhap thanh cong',
      token: token,
    };
  }

  @Post('register')
  async register(@Body() data: createUserDto) {
    const user = await this.auth.register(data);
    return user;
  }

  @UseGuards(JwtGuard)
  @Get('profile')
  async getProfile(@Request() req) {
    return this.auth.findUserById(req.user.id);
  }
}
