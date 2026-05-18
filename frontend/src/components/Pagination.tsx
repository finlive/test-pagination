import { PaginationInfo } from "../types";
import { Button } from "../elements";

interface PaginationProps {
  pagination: PaginationInfo;
  onPageChange: (page: number) => void;
}

function getPageRange(current: number, total: number): (number | "...")[] {
	if (total <= 7) {
		return Array.from({ length: total }, (_, i) => i + 1);
	}

	const pages: (number | "...")[] = [1];
	const rangeStart = Math.max(2, current - 2);
	const rangeEnd = Math.min(total - 1, current + 2);

	if (rangeStart > 2) pages.push("...");
	for (let i = rangeStart; i <= rangeEnd; i++) pages.push(i);
	if (rangeEnd < total - 1) pages.push("...");
	pages.push(total);

	return pages;
}

export default function Pagination({ pagination, onPageChange }: PaginationProps) {
	const { page, totalPages, total, hasNext, hasPrev } = pagination;
	const range = getPageRange(page, totalPages);

	return (
		<div className="mt-4">
			<div className="flex items-center justify-center gap-1 flex-wrap">
				<Button disabled={!hasPrev} onClick={() => onPageChange(page - 1)}>
          ← Précédent
				</Button>

				{range.map((p, i) =>
					p === "..." ? (
						<span
							key={`ellipsis-${i}`}
							className="px-2 py-2 text-sm text-gray-400 select-none"
						>
              …
						</span>
					) : (
						<Button key={p} active={p === page} onClick={() => onPageChange(p)}>
							{p}
						</Button>
					)
				)}

				<Button disabled={!hasNext} onClick={() => onPageChange(page + 1)}>
          Suivant →
				</Button>
			</div>
			<p className="text-center text-xs text-gray-400 mt-3" data-testid="pagination-info">
        Page {page} sur {totalPages} — {total} résultats
			</p>
		</div>
	);
}
