import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { userForTokenAndPayload } from '../dto/auth.type';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.MY_TOKEN!,
      ignoreExpiration: false,
    });
  }
  async validate(
    payload: userForTokenAndPayload,
  ): Promise<userForTokenAndPayload> {
    return {
      id: payload.id,
      name: payload.name,
      roles: payload.roles,
    };
  }
}
