import { IdeasResponse, SortOption } from "./types";

export interface FetchIdeasParams {
  page: number;
  size: number;
  sort: SortOption;
}

export async function fetchIdeas(
  params: FetchIdeasParams,
  signal?: AbortSignal
): Promise<IdeasResponse> {
  const qs = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
    sort: params.sort,
  });

  const res = await fetch(`/api/ideas?${qs.toString()}`, { signal });
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}
