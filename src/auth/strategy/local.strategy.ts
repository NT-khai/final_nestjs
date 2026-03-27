import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { AuthService } from '../auth.service';
import { userForTokenAndPayload } from '../dto/auth.type';
import { Injectable } from '@nestjs/common';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    super({
      usernameField: 'tendangnhap',
      passwordField: 'matkhau',
    });
  }

  async validate(
    tendangnhap: string,
    matkhau: string,
  ): Promise<userForTokenAndPayload | null> {
    const user = await this.authService.validateUser(tendangnhap, matkhau);

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      name: user.name,
      roles: user.roles,
    };
  }
}
