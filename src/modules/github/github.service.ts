import { Injectable, Inject } from '@nestjs/common';
import Redis from 'ioredis';
import { GithubClient } from './github.client';
import {
  TransformedRepository,
  TransformedIssue,
  TransformedRepositoryDetail,
  GithubRepositoryNode,
  GithubIssueNode,
  GetRepositoryResponse,
} from './interfaces/github-responses.interface';

const CACHE_TTL = 600;

@Injectable()
export class GithubService {
  constructor(
    private readonly githubClient: GithubClient,
    @Inject('REDIS_CLIENT') private readonly redis: Redis,
  ) {}

  async searchRepositories(language: string): Promise<TransformedRepository[]> {
    const cacheKey = `repositories:${language}`;
    const cached = await this.redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached) as TransformedRepository[];
    }

    const result = await this.githubClient.searchRepositories(language);
    const repositories = this.extractRepositories(result.search.nodes);

    await this.redis.setex(cacheKey, CACHE_TTL, JSON.stringify(repositories));

    return repositories;
  }

  async searchGoodFirstIssues(language: string): Promise<TransformedIssue[]> {
    const cacheKey = `issues:${language}`;
    const cached = await this.redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached) as TransformedIssue[];
    }

    const result = await this.githubClient.searchGoodFirstIssues(language);
    const issues = this.extractIssues(result.search.nodes);

    await this.redis.setex(cacheKey, CACHE_TTL, JSON.stringify(issues));

    return issues;
  }

  async getRepository(
    owner: string,
    repo: string,
  ): Promise<TransformedRepositoryDetail | null> {
    const cacheKey = `repository:${owner}:${repo}`;
    const cached = await this.redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached) as TransformedRepositoryDetail;
    }

    const result = await this.githubClient.getRepository(owner, repo);
    const repository = this.extractRepositoryDetail(result.repository);

    if (repository) {
      await this.redis.setex(cacheKey, CACHE_TTL, JSON.stringify(repository));
    }

    return repository;
  }

  private extractRepositories(
    nodes: (GithubRepositoryNode | null)[],
  ): TransformedRepository[] {
    return nodes
      .filter((node): node is GithubRepositoryNode => node !== null)
      .map((node) => ({
        name: node.name,
        owner: node.owner.login,
        stars: node.stargazerCount,
        forks: node.forkCount,
        url: node.url,
        description: node.description,
        language: node.primaryLanguage?.name ?? null,
      }));
  }

  private extractIssues(nodes: (GithubIssueNode | null)[]): TransformedIssue[] {
    return nodes
      .filter((node): node is GithubIssueNode => node !== null)
      .map((node) => ({
        title: node.title,
        repository: node.repository.nameWithOwner,
        url: node.url,
        labels: node.labels?.nodes.map((l) => l.name) ?? [],
      }));
  }

  private extractRepositoryDetail(
    repo: GetRepositoryResponse['repository'] | null,
  ): TransformedRepositoryDetail | null {
    if (!repo) return null;

    return {
      name: repo.name,
      owner: repo.owner.login,
      stars: repo.stargazerCount,
      forks: repo.forkCount,
      url: repo.url,
      description: repo.description,
      language: repo.primaryLanguage?.name ?? null,
      goodFirstIssuesCount: repo.issues.totalCount,
    };
  }
}
