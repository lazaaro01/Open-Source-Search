import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RepositoriesService } from './repositories.service';
import { SearchRepositoriesQueryDto } from './dto/search-repositories-query.dto';
import { RepositoryResponseDto } from './dto/repository-response.dto';

@ApiTags('Repositories')
@Controller('repositories')
export class RepositoriesController {
  constructor(private readonly repositoriesService: RepositoriesService) {}

  @Get('search')
  @ApiOperation({ summary: 'Search for trending repositories by language' })
  @ApiQuery({ name: 'language', required: false, example: 'typescript' })
  @ApiResponse({ status: 200, type: [RepositoryResponseDto] })
  search(
    @Query() query: SearchRepositoriesQueryDto,
  ): Promise<RepositoryResponseDto[]> {
    return this.repositoriesService.search(query.language || '');
  }

  @Get(':owner/:repo')
  @ApiOperation({ summary: 'Get repository details' })
  @ApiResponse({ status: 200, type: RepositoryResponseDto })
  @ApiResponse({ status: 404, description: 'Repository not found' })
  getRepository(
    @Param('owner') owner: string,
    @Param('repo') repo: string,
  ): Promise<RepositoryResponseDto> {
    return this.repositoriesService.getRepository(owner, repo);
  }
}
