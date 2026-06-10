export interface GithubRepositoryNode {
  name: string;
  owner: { login: string };
  stargazerCount: number;
  forkCount: number;
  url: string;
  description: string | null;
  primaryLanguage: { name: string } | null;
}

export interface GithubIssueNode {
  title: string;
  url: string;
  repository: { nameWithOwner: string };
  labels: { nodes: { name: string }[] } | null;
}

export interface SearchRepositoriesResponse {
  search: {
    nodes: GithubRepositoryNode[];
  };
}

export interface SearchIssuesResponse {
  search: {
    nodes: GithubIssueNode[];
  };
}

export interface GetRepositoryResponse {
  repository: GithubRepositoryNode & {
    issues: { totalCount: number };
  };
}

export interface TransformedRepository {
  name: string;
  owner: string;
  stars: number;
  forks: number;
  url: string;
  description: string | null;
  language: string | null;
}

export interface TransformedIssue {
  title: string;
  repository: string;
  url: string;
  labels: string[];
}

export interface TransformedRepositoryDetail extends TransformedRepository {
  goodFirstIssuesCount: number;
}
