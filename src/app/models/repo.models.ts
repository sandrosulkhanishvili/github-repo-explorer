export interface SearchResponseRaw {
  total_count: number;
  items: RepoRawItem[];
}

export interface ValueName {
  value: string;
  name: string;
}

export interface RepoRawItem {
  id: number;
  name: string;
  owner: {
    login: string;
    avatar_url: string;
  };
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}

export interface RepoItem {
  id: number;
  name: string;
  owner: string;
  avatarUrl: string;
  htmlUrl: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
}

export function toRepoItem(rawData: RepoRawItem[]): RepoItem[] {
  return rawData.map((item) => ({
    id: item.id,
    name: item.name,
    owner: item.owner.login,
    avatarUrl: item.owner.avatar_url,
    htmlUrl: item.html_url,
    description: item.description,
    language: item.language,
    stars: item.stargazers_count,
    updatedAt: item.updated_at,
  }));
}
