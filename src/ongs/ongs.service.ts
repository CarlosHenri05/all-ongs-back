import {
  Injectable,
  NotFoundException,
  ConflictException,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OngCategory } from '../generated/prisma/enums';
import { OngRequestDTO, OngResponseDTO } from './ong.dto';
import { OngMapper } from './ong.mapper';
import * as bcrypt from 'bcrypt';
import { CnpjService } from './cnpj.service';
import { Ong } from '../generated/prisma/client';

@Injectable()
export class OngsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cnpjService: CnpjService,
  ) {}

  async create(data: OngRequestDTO): Promise<OngResponseDTO> {
    // Verifica se o CNPJ já está cadastrado
    const ongExists = await this.prisma.ong.findUnique({
      where: { cnpj: data.cnpj },
    });

    if (ongExists) {
      throw new ConflictException('Uma ONG com este CNPJ já está cadastrada.');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const cnpjValidado = await this.cnpjService.validarCnpjONG(data.cnpj);

    if (!cnpjValidado)
      throw new HttpException(
        'O CNPJ não foi validado. Ou ele não existe na receita ou não está ativo.',
        HttpStatus.BAD_REQUEST,
      );

    const ong = await this.prisma.ong.create({
      data: {
        ...data,
        password: hashedPassword,
      },
    });

    return OngMapper.mapToResponseDTO(ong);
  }

  async findAll(
    search?: string,
    category?: OngCategory,
  ): Promise<OngResponseDTO[]> {
    const where: any = {};

    // Aplica o filtro de busca textual (nome ou descrição)
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Aplica o filtro de categoria
    if (category) {
      where.category = category;
    }

    const ongs = await this.prisma.ong.findMany({
      where,
      include: {
        _count: {
          select: { favoritedBy: true, donations: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return ongs.map((ong: Ong) => OngMapper.mapToResponseDTO(ong));
  }

  async findById(id: string): Promise<OngResponseDTO> {
    const ong = await this.prisma.ong.findUnique({
      where: { id },
      include: {
        _count: {
          select: { favoritedBy: true, donations: true },
        },
      },
    });

    if (!ong) {
      throw new NotFoundException('ONG com esse ID não encontrada.');
    }

    return OngMapper.mapToResponseDTO(ong);
  }

  async update(
    id: string,
    data: Partial<OngRequestDTO>,
  ): Promise<OngResponseDTO> {
    // Garante que a ONG existe antes de tentar atualizar
    await this.findById(id);

    const updatedOng = await this.prisma.ong.update({
      where: { id },
      data,
      include: {
        _count: {
          select: { favoritedBy: true, donations: true },
        },
      },
    });

    return OngMapper.mapToResponseDTO(updatedOng);
  }

  async delete(id: string): Promise<boolean> {
    // Garante que a ONG existe antes de tentar deletar
    await this.findById(id);

    await this.prisma.ong.delete({
      where: { id },
    });

    return true;
  }

  async getAuthDetailsByEmail(email: string): Promise<Ong | null> {
    return await this.prisma.ong.findUnique({
      where: {
        email,
      },
    });
  }
}
