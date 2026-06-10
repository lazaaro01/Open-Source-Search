import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateFavoriteDto } from './dto/create-favorite.dto';
import { FavoriteResponseDto } from './dto/favorite-response.dto';

@Injectable()
export class FavoritesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateFavoriteDto): Promise<FavoriteResponseDto> {
    return this.prisma.favorite.create({
      data: {
        repositoryName: dto.repositoryName,
        owner: dto.owner,
        url: dto.url,
      },
    });
  }

  async findAll(): Promise<FavoriteResponseDto[]> {
    return this.prisma.favorite.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}
