import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      // Extrai o token do cabeçalho de autorização padrão
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      // DEVE ser a mesma chave secreta que você usou no AuthModule!
      secretOrKey: process.env.JWT_SECRET || 'super_secret_key',
    });
  }

  // Se o token for válido, esse método é chamado automaticamente.
  // O que você retornar aqui será injetado no objeto "req.user" dos seus controllers.
  async validate(payload: any) {
    return { userId: payload.sub, email: payload.email, role: payload.role };
  }
}
