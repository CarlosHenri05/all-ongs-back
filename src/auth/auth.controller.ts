import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import type { UserRequestDTO } from '../users/user.dto';
import { UnauthorizedException } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
  ) {}

  // ROTA 1: LOGIN
  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body() signInDto: Record<string, string>) {
    // 1. Valida o usuário
    const validUser = await this.authService.validateUser(
      signInDto.email,
      signInDto.password,
    );

    if (!validUser) {
      // Retorna erro se a senha ou email estiverem errados
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // 2. Gera e retorna o token JWT
    return this.authService.login(validUser);
  }

  // ROTA 2: REGISTER
  @Post('register')
  async register(@Body() userData: UserRequestDTO) {
    const newUser = await this.usersService.create(userData);

    return newUser;
  }
}
