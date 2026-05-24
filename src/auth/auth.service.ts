import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { UserResponseDTO } from '../users/user.dto';
import * as bcrypt from 'bcrypt';
import { OngsService } from '../ongs/ongs.service';
import { OngResponseDTO } from '../ongs/ong.dto';
import { OngMapper } from '../ongs/ong.mapper';
import { UserMapper } from '../users/user.mapper';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly ongsService: OngsService,
  ) {}

  // 1. Valida as credenciais do usuário
  async validateUser(email: string, pass: string): Promise<UserResponseDTO> {
    const user = await this.usersService.getAuthDetailsByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Usuário não autorizado.');
    }

    const passwordMatch = await bcrypt.compare(pass, user.password);

    if (!passwordMatch) {
      throw new UnauthorizedException('Usuário não autorizado.');
    }

    return UserMapper.userToResponse(user);
  }

  async validateOng(email: string, pass: string): Promise<OngResponseDTO> {
    // Você precisará criar este método interno no OngsService,
    // idêntico ao que fez no UsersService, retornando a ONG com a senha!
    const ong = await this.ongsService.getAuthDetailsByEmail(email);

    if (!ong) {
      throw new UnauthorizedException('ONG não autorizada.');
    }

    const passwordMatch = await bcrypt.compare(pass, ong.password);

    if (!passwordMatch) {
      throw new UnauthorizedException('ONG não autorizada.');
    }

    return OngMapper.mapToResponseDTO(ong);
  }

  // 2. Gera o Token JWT após a validação
  async login(entity: any) {
    // O 'sub' é o padrão do JWT para o ID do sujeito (usuário)
    const payload = { email: entity.email, sub: entity.id, role: entity.role };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
