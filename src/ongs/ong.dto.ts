import { OngCategory, Role } from '../generated/prisma/enums';

export interface OngRequestDTO {
  name: string;
  description: string;
  email: string;
  password: string;
  cnpj: string;
  category: OngCategory;
  location: string;
}

export interface OngResponseDTO {
  id: string;
  name: string;
  description: string;
  category: OngCategory;
  location: string;
  createdAt: Date;

  role: Role;

  favoritesCount?: number;
  donationsCount?: number;
}

export interface CnpjResponseDTO {
  cnpj: string;

  razaoSocial: string;

  nomeFantasia: string | null;

  situacaoCadastral: string;

  naturezaJuridica: string;

  cnaePrincipal: string;

  cidade: string;

  uf: string;

  telefone: string | null;

  email: string | null;

  dataInicioAtividade: string;

  presidente: string | null;
}
