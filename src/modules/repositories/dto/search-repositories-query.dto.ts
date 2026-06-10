import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class SearchRepositoriesQueryDto {
  @ApiPropertyOptional({
    description: 'Programming language to filter by',
    example: 'typescript',
  })
  @IsOptional()
  @IsString()
  language?: string;
}
