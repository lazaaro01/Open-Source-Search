import { ApiProperty } from '@nestjs/swagger';

export class FavoriteResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'nestjs' })
  repositoryName: string;

  @ApiProperty({ example: 'nestjs' })
  owner: string;

  @ApiProperty({ example: 'https://github.com/nestjs/nest' })
  url: string;

  @ApiProperty({ example: '2026-06-09T22:00:00.000Z' })
  createdAt: Date;
}
