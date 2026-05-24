import { OngResponseDTO } from './ong.dto';

export class OngMapper {
  public static mapToResponseDTO(ong: any): OngResponseDTO {
    return {
      id: ong.id,
      name: ong.name,
      description: ong.description,
      category: ong.category,
      location: ong.location,
      createdAt: ong.createdAt,
      // Retorna a contagem das relações (se existirem), caso contrário, 0
      favoritesCount: ong._count?.favoritedBy ?? 0,
      donationsCount: ong._count?.donations ?? 0,
    };
  }
}
