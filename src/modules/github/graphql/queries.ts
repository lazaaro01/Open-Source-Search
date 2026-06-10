export const SEARCH_REPOSITORIES_QUERY = `
  query SearchRepositories($query: String!, $first: Int) {
    search(query: $query, type: REPOSITORY, first: $first) {
      nodes {
        ... on Repository {
          name
          owner { login }
          stargazerCount
          forkCount
          url
          description
          primaryLanguage { name }
        }
      }
    }
  }
`;

export const SEARCH_GOOD_FIRST_ISSUES_QUERY = `
  query SearchGoodFirstIssues($query: String!, $first: Int) {
    search(query: $query, type: ISSUE, first: $first) {
      nodes {
        ... on Issue {
          title
          url
          repository { nameWithOwner }
          labels(first: 5) {
            nodes { name }
          }
        }
      }
    }
  }
`;

export const GET_REPOSITORY_QUERY = `
  query GetRepository($owner: String!, $repo: String!) {
    repository(owner: $owner, name: $repo) {
      name
      owner { login }
      stargazerCount
      forkCount
      url
      description
      primaryLanguage { name }
      issues(states: OPEN, first: 5, labels: ["good first issue"]) {
        totalCount
      }
    }
  }
`;
