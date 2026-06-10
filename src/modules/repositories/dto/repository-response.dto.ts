import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RepositoryResponseDto {
  @ApiProperty({ example: 'nestjs' })
  name: string;

  @ApiProperty({ example: 'nestjs' })
  owner: string;

  @ApiProperty({ example: 70000 })
  stars: number;

  @ApiProperty({ example: 8000 })
  forks: number;

  @ApiProperty({ example: 'https://github.com/nestjs/nest' })
  url: string;

  @ApiPropertyOptional({ example: 'A progressive Node.js framework' })
  description: string | null;

  @ApiPropertyOptional({ example: 'TypeScript' })
  language: string | null;
}
