export interface ApiImage {
  id: number;
  mime: string;
  file_name: string;
  url: string;
}

export interface Idea {
  id: number;
  slug: string;
  title: string;
  published_at: string;
  small_image: ApiImage[] | null;
  medium_image: ApiImage[] | null;
}

export interface IdeasMeta {
  current_page: number;
  from: number | null;
  to: number | null;
  total: number;
  per_page: number;
  last_page: number;
}

export interface IdeasResponse {
  data: Idea[];
  meta: IdeasMeta;
}

export type SortOption = "-published_at" | "published_at";

export const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;
export type PageSize = (typeof PAGE_SIZE_OPTIONS)[number];
