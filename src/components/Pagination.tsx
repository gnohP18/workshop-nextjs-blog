"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface PaginationProps {
  total?: number;
  limit?: number;
}

export default function Pagination({ total = 0, limit = 12 }: PaginationProps) {
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  const createPageLink = (page: number) => {
      const params = new URLSearchParams(searchParams);
      params.set("page", page.toString());
      return `/?${params.toString()}`;
  };

  return (
    <div className="row mt-12 mb-24">
      <nav className="pagination flex justify-center items-center space-x-2">
        {currentPage > 1 && (
             <Link href={createPageLink(currentPage - 1)} className="page-numbers prev text-[#151515] px-3 py-2 hover:bg-[#151515] hover:text-white transition-colors rounded-sm">
                Prev
             </Link>
        )}
        
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
            // Simple pagination: show all squares or limited window? 
            // For now, let's just show all if small, or strict window. 
            // Given the mock has many numbers, let's just show a window or all if < 10.
            if (totalPages > 10 && Math.abs(page - currentPage) > 2 && page !== 1 && page !== totalPages) {
                 if (Math.abs(page - currentPage) === 3) return <span key={page} className="px-1">...</span>;
                 return null;
            }

            return (
                <Link
                    key={page}
                    href={createPageLink(page)}
                    className={`page-numbers px-4 py-2 rounded-sm transition-colors font-bold ${
                    page === currentPage
                        ? "bg-[#151515] text-white current"
                        : "text-[#151515] hover:bg-[#151515] hover:text-white"
                    }`}
                >
                    {page}
                </Link>
             )
        })}

        {currentPage < totalPages && (
            <Link href={createPageLink(currentPage + 1)} className="page-numbers next text-[#151515] px-3 py-2 hover:bg-[#151515] hover:text-white transition-colors rounded-sm">
                Next
            </Link>
        )}
      </nav>
    </div>
  );
}
