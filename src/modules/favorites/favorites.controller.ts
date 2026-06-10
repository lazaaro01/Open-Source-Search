import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { FavoritesService } from './favorites.service';
import { CreateFavoriteDto } from './dto/create-favorite.dto';
import { FavoriteResponseDto } from './dto/favorite-response.dto';

@ApiTags('Favorites')
@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Post()
  @ApiOperation({ summary: 'Favorite a repository' })
  @ApiResponse({ status: 201, type: FavoriteResponseDto })
  create(@Body() dto: CreateFavoriteDto): Promise<FavoriteResponseDto> {
    return this.favoritesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all favorite repositories' })
  @ApiResponse({ status: 200, type: [FavoriteResponseDto] })
  findAll(): Promise<FavoriteResponseDto[]> {
    return this.favoritesService.findAll();
  }
}
