import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register() { }

  @Post('verify-email')
  verifyEmail() { }

  @Post('resend-email')
  resendEmail() {}

  @Post('login')
  login() { }

  @Post('forgot-password')
  forgotPassword() { }

  @Post('reset-password')
  resetPassword() { }

  @Get('google-oauth')
  googleSignIn() { }

  @Get('github-oauth')
  githubSignIn() {}
}
