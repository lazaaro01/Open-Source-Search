import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GraphQLClient } from 'graphql-request';
import {
  SEARCH_REPOSITORIES_QUERY,
  SEARCH_GOOD_FIRST_ISSUES_QUERY,
  GET_REPOSITORY_QUERY,
} from './graphql/queries';
import {
  SearchRepositoriesResponse,
  SearchIssuesResponse,
  GetRepositoryResponse,
} from './interfaces/github-responses.interface';

@Injectable()
export class GithubClient {
  private client: GraphQLClient;

  constructor(private configService: ConfigService) {
    this.client = new GraphQLClient(
      configService.getOrThrow<string>('github.graphqlUrl'),
      {
        headers: {
          Authorization: `Bearer ${configService.getOrThrow<string>('github.token')}`,
        },
      },
    );
  }

  async searchRepositories(
    language: string,
    first = 10,
  ): Promise<SearchRepositoriesResponse> {
    const query = `language:${language} sort:stars-desc`;
    return this.client.request<SearchRepositoriesResponse>(
      SEARCH_REPOSITORIES_QUERY,
      { query, first },
    );
  }

  async searchGoodFirstIssues(
    language: string,
    first = 10,
  ): Promise<SearchIssuesResponse> {
    const query = `language:${language} label:"good first issue" state:open`;
    return this.client.request<SearchIssuesResponse>(
      SEARCH_GOOD_FIRST_ISSUES_QUERY,
      { query, first },
    );
  }

  async getRepository(
    owner: string,
    repo: string,
  ): Promise<GetRepositoryResponse> {
    return this.client.request<GetRepositoryResponse>(GET_REPOSITORY_QUERY, {
      owner,
      repo,
    });
  }
}
