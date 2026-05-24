import { Role } from '../generated/prisma/enums';

export interface UserRequestDTO {
  name: string;
  email: string;
  password: string;
}

export interface UserResponseDTO {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: Date;
}
