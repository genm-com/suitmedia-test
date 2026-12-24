import { PAGE_SIZE_OPTIONS, SortOption } from "@/lib/types";
import styles from "./Toolbar.module.css";

interface ToolbarProps {
  from: number | null;
  to: number | null;
  total: number;
  size: number;
  sort: SortOption;
  onSizeChange: (size: number) => void;
  onSortChange: (sort: SortOption) => void;
}

export default function Toolbar({
  from,
  to,
  total,
  size,
  sort,
  onSizeChange,
  onSortChange,
}: ToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <p className={styles.showing}>
        {total > 0 ? (
          <>
            Showing {from} - {to} of {total}
          </>
        ) : (
          "No results"
        )}
      </p>

      <div className={styles.controls}>
        <label className={styles.control}>
          <span>Show per page:</span>
          <select
            value={size}
            onChange={(e) => onSizeChange(Number(e.target.value))}
            aria-label="Items per page"
          >
            {PAGE_SIZE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.control}>
          <span>Sort by:</span>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort order"
          >
            <option value="-published_at">Newest</option>
            <option value="published_at">Oldest</option>
          </select>
        </label>
      </div>
    </div>
  );
}
