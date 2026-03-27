import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { userForTokenAndPayload } from './dto/auth.type';
import { createUserDto } from './dto/create-user.dto';
import { users_role } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtservice: JwtService,
  ) {}

  async findUserByTendangnhap(tendangnhap: string) {
    return this.prisma.users.findFirst({
      where: { tendangnhap },
    });
  }

  async findUserById(id: number) {
    return await this.prisma.users.findFirst({
      where: { id: id },
    });
  }

  async validateUser(
    tendangnhap: string,
    matkhau: string,
  ): Promise<userForTokenAndPayload | null> {
    const user = await this.findUserByTendangnhap(tendangnhap);
    if (!user) {
      return null;
    }
    const checkMatKhau = await bcrypt.compare(matkhau, user.matkhau);
    if (!checkMatKhau) {
      throw new UnauthorizedException('Mat khau khong chinh xac');
    }
    return {
      id: user.id,
      name: user.ten,
      roles: user.role,
    };
  }

  async login(user: userForTokenAndPayload) {
    const payload: userForTokenAndPayload = user;
    const token = await this.jwtservice.sign(payload);
    return {
      access_token: token,
    };
  }

  async register(newUser: createUserDto) {
    const findUser = await this.findUserByTendangnhap(newUser.tendangnhap);
    if (findUser) {
      throw new UnauthorizedException('Tên đăng nhập đã tồn tại');
    }

    if (newUser.matKhau !== newUser.confirmMatKhau) {
      throw new UnauthorizedException('Mật khẩu không trùng khớp');
    }

    const hashMatKhau = await bcrypt.hash(newUser.matKhau, 10);
    return this.prisma.users.create({
      data: {
        ten: newUser.ten,
        email: newUser.email,
        tendangnhap: newUser.tendangnhap,
        matkhau: hashMatKhau,
        role: (newUser.role as users_role) ?? users_role.client,
      },
    });
  }
}
