import { Idea } from "@/lib/types";
import { formatPublishedDate } from "@/lib/format";
import styles from "./PostCard.module.css";

const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#e6e6e6"/></svg>'
  );

function pickImage(idea: Idea): string {
  return (
    idea.medium_image?.[0]?.url ||
    idea.small_image?.[0]?.url ||
    FALLBACK_IMAGE
  );
}

export default function PostCard({ idea }: { idea: Idea }) {
  return (
    <article className={styles.card}>
      <div className={styles.thumb}>
        {/* Native lazy loading keeps off-screen thumbnails from loading. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pickImage(idea)}
          alt={idea.title}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={styles.body}>
        <p className={styles.date}>{formatPublishedDate(idea.published_at)}</p>
        <h3 className={styles.title} title={idea.title}>
          {idea.title}
        </h3>
      </div>
    </article>
  );
}
