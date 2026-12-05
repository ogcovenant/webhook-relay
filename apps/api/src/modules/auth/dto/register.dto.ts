import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsStrongPassword,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({ minLength: 3, example: 'Ada' })
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  firstname: string;

  @ApiPropertyOptional({ example: 'Lovelace' })
  @IsOptional()
  @IsString()
  lastname?: string;

  @ApiProperty({ example: 'ada@relay.dev' })
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;

  @ApiProperty({ minLength: 8 })
  @IsNotEmpty()
  @IsStrongPassword({ minLength: 8 })
  password: string;
}
