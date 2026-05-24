import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CnpjResponseDTO } from './ong.dto';
import { HttpService } from '@nestjs/axios';
import { CnpjMapper } from './cnpj.mapper';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CnpjService {
  constructor(private readonly httpService: HttpService) {}

  private static URL_BASE = 'https://brasilapi.com.br/';

  async validarCnpjONG(cnpj: string): Promise<boolean> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${CnpjService.URL_BASE}api/cnpj/v1/${cnpj}`),
      );

      const data = response.data;

      return data.descricao_situacao_cadastral === 'ATIVA';
    } catch {
      return false;
    }
  }
}
