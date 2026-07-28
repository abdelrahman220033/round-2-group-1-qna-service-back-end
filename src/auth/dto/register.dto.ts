import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: ' ' })
  @IsNotEmpty({ message: ' ' })
  email: string;

  @IsString()
  @MinLength(6, { message: '' })
  @IsNotEmpty({ message: '' })
  password: string;

  @IsString()
  @IsNotEmpty({ message: '' })
  name: string;
}