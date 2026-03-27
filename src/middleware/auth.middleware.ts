import { NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    if (req.method === 'POST') {
      console.log(new Date().toDateString());
      console.log(req.body);
    }
    next();
  }
}
