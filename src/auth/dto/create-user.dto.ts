import {
  IsString,
  IsNumber,
  IsEmail,
  Min,
  MinLength,
  IsOptional,
} from 'class-validator';

export class createUserDto {
  @IsString()
  ten!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6)
  tendangnhap!: string;

  @IsString()
  @MinLength(8)
  matKhau!: string;

  @IsString()
  @MinLength(8)
  confirmMatKhau!: string;

  @IsOptional()
  @IsString()
  role?: string;
}
