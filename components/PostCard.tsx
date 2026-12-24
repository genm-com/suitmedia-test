"use client";

import { useState } from "react";
import { Idea } from "@/lib/types";
import { formatPublishedDate } from "@/lib/format";
import styles from "./PostCard.module.css";

function pickImage(idea: Idea): string | null {
  return idea.medium_image?.[0]?.url || idea.small_image?.[0]?.url || null;
}

export default function PostCard({ idea }: { idea: Idea }) {
  const src = pickImage(idea);
  const [failed, setFailed] = useState(false);

  return (
    <article className={styles.card}>
      <div className={styles.thumb}>
        {src && !failed ? (
          // Native lazy loading keeps off-screen thumbnails from loading.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={idea.title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
          />
        ) : (
          // Shown when the upstream image host refuses the request (it
          // returns 403 to all external clients), keeping the card tidy.
          <div className={styles.placeholder} aria-hidden="true" />
        )}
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
