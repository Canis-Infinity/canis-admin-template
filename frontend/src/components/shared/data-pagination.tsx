"use client"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination"
export function DataPagination({
  page,
  count,
  onChange,
}: {
  page: number
  count: number
  onChange: (page: number) => void
}) {
  const last = Math.max(1, count)
  const pages = Array.from({ length: last }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === last || Math.abs(n - page) <= 1
  )
  return (
    <Pagination aria-label="資料分頁" className="mx-0 w-auto">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            text="上一頁"
            aria-label="上一頁"
            role="link"
            href={`?page=${Math.max(1, page - 1)}`}
            aria-disabled={page === 1}
            tabIndex={page === 1 ? -1 : undefined}
            className={
              page === 1 ? "pointer-events-none opacity-50" : undefined
            }
            onClick={(e) => {
              e.preventDefault()
              if (page > 1) onChange(page - 1)
            }}
          />
        </PaginationItem>
        {pages.flatMap((n, i) => [
          ...(i > 0 && n - pages[i - 1] > 1
            ? [
                <PaginationItem key={`gap-${n}`}>
                  <PaginationEllipsis />
                </PaginationItem>,
              ]
            : []),
          <PaginationItem key={n}>
            <PaginationLink
              role="link"
              aria-label={`第 ${n} 頁`}
              href={`?page=${n}`}
              isActive={n === page}
              onClick={(e) => {
                e.preventDefault()
                onChange(n)
              }}
            >
              {n}
            </PaginationLink>
          </PaginationItem>,
        ])}
        <PaginationItem>
          <PaginationNext
            text="下一頁"
            aria-label="下一頁"
            role="link"
            href={`?page=${Math.min(last, page + 1)}`}
            aria-disabled={page === last}
            tabIndex={page === last ? -1 : undefined}
            className={
              page === last ? "pointer-events-none opacity-50" : undefined
            }
            onClick={(e) => {
              e.preventDefault()
              if (page < last) onChange(page + 1)
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
