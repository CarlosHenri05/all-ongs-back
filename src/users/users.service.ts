import {
  ConflictException,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserRequestDTO, UserResponseDTO } from './user.dto';
import { UserMapper } from './user.mapper';
import { User } from '../generated/prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(userData: UserRequestDTO): Promise<UserResponseDTO> {
    const userEmail = userData.email;

    const userExists: Boolean = await this.userExistsByEmail(userEmail);

    if (userExists)
      throw new ConflictException('Usuário já foi cadastrado com esse email');

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const user = await this.prisma.user.create({
      data: {
        ...userData,
        password: hashedPassword,
      },
    });

    return UserMapper.userToResponse(user);
  }

  async findAll(): Promise<UserResponseDTO[]> {
    const userList: User[] = await this.prisma.user.findMany();

    return UserMapper.userListToResponseList(userList);
  }

  async findById(id: string): Promise<UserResponseDTO> {
    const user: User | null = await this.prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!user)
      throw new HttpException(
        'Usuário com esse ID não existe',
        HttpStatus.NOT_FOUND,
      );

    return UserMapper.userToResponse(user);
  }

  async findByEmail(email: string): Promise<UserResponseDTO> {
    const user: User | null = await this.prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!user)
      throw new HttpException(
        'Usuário com esse EMAIL não existe',
        HttpStatus.NOT_FOUND,
      );

    return UserMapper.userToResponse(user);
  }

  async update(
    id: string,
    userData: Partial<UserRequestDTO>,
  ): Promise<UserResponseDTO> {
    const userUpdated = await this.prisma.user.update({
      where: {
        id,
      },
      data: userData,
    });

    return UserMapper.userToResponse(userUpdated);
  }

  async delete(id: string): Promise<Boolean> {
    const deleted = await this.prisma.user.delete({
      where: {
        id,
      },
    });

    return true;
  }

  private async userExistsByEmail(userEmail: string): Promise<Boolean> {
    const existingUser = await this.prisma.user.findUnique({
      where: {
        email: userEmail,
      },
    });

    if (existingUser) {
      return true;
    }
    return false;
  }

  async getAuthDetailsByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    return user;
  }
}
