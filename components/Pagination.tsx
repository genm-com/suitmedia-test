import styles from "./Pagination.module.css";

interface PaginationProps {
  current: number;
  last: number;
  onChange: (page: number) => void;
}

// Build a compact page list with ellipses, e.g. 1 … 4 5 [6] 7 8 … 20
function buildPages(current: number, last: number): (number | "...")[] {
  const pages: (number | "...")[] = [];
  const window = 2;
  for (let p = 1; p <= last; p++) {
    if (
      p === 1 ||
      p === last ||
      (p >= current - window && p <= current + window)
    ) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }
  return pages;
}

export default function Pagination({
  current,
  last,
  onChange,
}: PaginationProps) {
  if (last <= 1) return null;
  const pages = buildPages(current, last);

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button
        className={styles.arrow}
        onClick={() => onChange(1)}
        disabled={current === 1}
        aria-label="First page"
      >
        &laquo;
      </button>
      <button
        className={styles.arrow}
        onClick={() => onChange(current - 1)}
        disabled={current === 1}
        aria-label="Previous page"
      >
        &lsaquo;
      </button>

      {pages.map((p, i) =>
        p === "..." ? (
          <span key={`gap-${i}`} className={styles.gap}>
            &hellip;
          </span>
        ) : (
          <button
            key={p}
            className={p === current ? styles.active : styles.page}
            onClick={() => onChange(p)}
            aria-current={p === current ? "page" : undefined}
          >
            {p}
          </button>
        )
      )}

      <button
        className={styles.arrow}
        onClick={() => onChange(current + 1)}
        disabled={current === last}
        aria-label="Next page"
      >
        &rsaquo;
      </button>
      <button
        className={styles.arrow}
        onClick={() => onChange(last)}
        disabled={current === last}
        aria-label="Last page"
      >
        &raquo;
      </button>
    </nav>
  );
}
