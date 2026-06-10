import { Injectable } from '@nestjs/common';
import { GithubService } from '../github/github.service';
import { IssueResponseDto } from './dto/issue-response.dto';

@Injectable()
export class IssuesService {
  constructor(private readonly githubService: GithubService) {}

  async findGoodFirst(language: string): Promise<IssueResponseDto[]> {
    return this.githubService.searchGoodFirstIssues(language);
  }
}
