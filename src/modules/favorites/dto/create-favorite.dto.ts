import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFavoriteDto {
  @ApiProperty({ example: 'nestjs' })
  @IsString()
  @IsNotEmpty()
  repositoryName: string;

  @ApiProperty({ example: 'nestjs' })
  @IsString()
  @IsNotEmpty()
  owner: string;

  @ApiProperty({ example: 'https://github.com/nestjs/nest' })
  @IsString()
  @IsNotEmpty()
  url: string;
}
