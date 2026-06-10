import { registerAs } from '@nestjs/config';

export default registerAs('github', () => ({
  token: process.env.GITHUB_TOKEN,
  graphqlUrl:
    process.env.GITHUB_GRAPHQL_URL || 'https://api.github.com/graphql',
}));
