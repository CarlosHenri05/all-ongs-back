import { User } from '../generated/prisma/client';
import { UserResponseDTO } from './user.dto';

export class UserMapper {
  public static userToResponse(user: User): UserResponseDTO {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    };
  }

  public static userListToResponseList(userList: User[]): UserResponseDTO[] {
    return userList.map((user) => this.userToResponse(user));
  }
}
