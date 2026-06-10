import { Injectable, NotFoundException } from '@nestjs/common';
import { GithubService } from '../github/github.service';
import { RepositoryResponseDto } from './dto/repository-response.dto';

@Injectable()
export class RepositoriesService {
  constructor(private readonly githubService: GithubService) {}

  async search(language: string): Promise<RepositoryResponseDto[]> {
    return this.githubService.searchRepositories(language);
  }

  async getRepository(
    owner: string,
    repo: string,
  ): Promise<RepositoryResponseDto> {
    const result = await this.githubService.getRepository(owner, repo);
    if (!result) {
      throw new NotFoundException(`Repository ${owner}/${repo} not found`);
    }
    return result;
  }
}
