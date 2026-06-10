export interface IRepository {
  name: string;
  owner: string;
  stars: number;
  forks: number;
  url: string;
  description?: string;
  language?: string;
}
