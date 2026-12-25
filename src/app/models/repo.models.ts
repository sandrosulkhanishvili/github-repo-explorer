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
export type SearchStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error' | 'rate-limited';

export interface StateMessageModel {
  icon: string;
  title: string;
  text: string;
}
