import { ApiProperty } from '@nestjs/swagger';

export class IssueResponseDto {
  @ApiProperty({ example: 'Fix validation bug' })
  title: string;

  @ApiProperty({ example: 'nestjs/nest' })
  repository: string;

  @ApiProperty({ example: 'https://github.com/nestjs/nest/issues/1' })
  url: string;

  @ApiProperty({ example: ['good first issue', 'help wanted'] })
  labels: string[];
}
