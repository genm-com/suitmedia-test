"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Banner from "./Banner";
import Toolbar from "./Toolbar";
import PostCard from "./PostCard";
import Pagination from "./Pagination";
import { fetchIdeas } from "@/lib/api";
import {
  Idea,
  IdeasMeta,
  PAGE_SIZE_OPTIONS,
  SortOption,
} from "@/lib/types";
import styles from "./IdeasPage.module.css";

const BANNER_IMAGE =
  "https://assets.suitdev.com/storage/files/5819/conversions/shutterstock_1771500266-(1)-medium.jpg";

const DEFAULTS = { page: 1, size: 10, sort: "-published_at" as SortOption };

// Read state from the URL so sort / size / page survive a refresh.
function parseState(params: URLSearchParams) {
  const page = Math.max(1, Number(params.get("page")) || DEFAULTS.page);

  const sizeRaw = Number(params.get("size")) || DEFAULTS.size;
  const size = (PAGE_SIZE_OPTIONS as readonly number[]).includes(sizeRaw)
    ? sizeRaw
    : DEFAULTS.size;

  const sortRaw = params.get("sort");
  const sort: SortOption =
    sortRaw === "published_at" || sortRaw === "-published_at"
      ? sortRaw
      : DEFAULTS.sort;

  return { page, size, sort };
}

export default function IdeasPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { page, size, sort } = useMemo(
    () => parseState(searchParams),
    [searchParams]
  );

  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [meta, setMeta] = useState<IdeasMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Update the URL (which drives all state). `scroll: false` keeps position.
  const updateUrl = useCallback(
    (next: Partial<{ page: number; size: number; sort: SortOption }>) => {
      const params = new URLSearchParams(searchParams.toString());
      const merged = { page, size, sort, ...next };
      params.set("page", String(merged.page));
      params.set("size", String(merged.size));
      params.set("sort", merged.sort);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [page, size, sort, pathname, router, searchParams]
  );

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchIdeas({ page, size, sort }, controller.signal)
      .then((res) => {
        setIdeas(res.data);
        setMeta(res.meta);
      })
      .catch((err) => {
        if (err?.name !== "AbortError") setError("Failed to load ideas.");
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [page, size, sort]);

  const lastPage = meta?.last_page ?? 1;

  return (
    <>
      <Banner
        imageUrl={BANNER_IMAGE}
        title="Ideas"
        subtitle="Where all our great things begin"
      />

      <div className={`container ${styles.content}`}>
        <Toolbar
          from={meta?.from ?? null}
          to={meta?.to ?? null}
          total={meta?.total ?? 0}
          size={size}
          sort={sort}
          // Changing size or sort returns to page 1.
          onSizeChange={(s) => updateUrl({ size: s, page: 1 })}
          onSortChange={(s) => updateUrl({ sort: s, page: 1 })}
        />

        {error && <p className={styles.state}>{error}</p>}
        {loading && !error && <p className={styles.state}>Loading…</p>}

        {!loading && !error && (
          <>
            <div className={styles.grid}>
              {ideas.map((idea) => (
                <PostCard key={idea.id} idea={idea} />
              ))}
            </div>

            <Pagination
              current={page}
              last={lastPage}
              onChange={(p) => {
                updateUrl({ page: p });
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </>
        )}
      </div>
    </>
  );
}
