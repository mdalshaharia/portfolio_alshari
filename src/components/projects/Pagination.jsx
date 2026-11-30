// components/projects/Pagination.jsx
"use client";

// 1 … 4 5 6 … 12   (always shows first, last, and the pages around the current one)
function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = new Set([1, total, current - 1, current, current + 1]);
  if (current <= 3) [2, 3, 4].forEach((n) => pages.add(n));
  if (current >= total - 2) [total - 1, total - 2, total - 3].forEach((n) => pages.add(n));

  const sorted = [...pages].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const result = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) result.push("gap");
    result.push(n);
  });
  return result;
}

const base =
  "grid h-10 min-w-10 place-items-center rounded-[3px] border px-3 text-[13px] tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--brown)]";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-1.5">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className={`${base} border-[var(--line)] hover:border-[var(--brown)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[var(--line)]`}
      >
        ←
      </button>

      {pageList(page, totalPages).map((item, i) =>
        item === "gap" ? (
          <span key={`gap-${i}`} aria-hidden="true" className="px-1 text-[var(--brown-soft)]">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-label={`Page ${item}`}
            aria-current={item === page ? "page" : undefined}
            className={`${base} ${
              item === page
                ? "border-[var(--brown)] bg-[var(--brown)] font-semibold text-[var(--cream-light)]"
                : "border-[var(--line)] hover:border-[var(--brown)]"
            }`}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className={`${base} border-[var(--line)] hover:border-[var(--brown)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[var(--line)]`}
      >
        →
      </button>
    </nav>
  );
}
