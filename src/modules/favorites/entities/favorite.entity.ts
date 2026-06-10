import { ApiProperty } from '@nestjs/swagger';

export class Favorite {
  @ApiProperty()
  id: number;

  @ApiProperty()
  repositoryName: string;

  @ApiProperty()
  owner: string;

  @ApiProperty()
  url: string;

  @ApiProperty()
  createdAt: Date;
}
