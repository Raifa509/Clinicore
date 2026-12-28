import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
    page,
    setPage,
    totalCount,
    pageSize = 10
}) {
    const totalPages = Math.ceil(totalCount / pageSize);

    if (totalPages <= 1) return null;

    return (
        <div className="flex items-center justify-end gap-3 mt-5">

            <button
                onClick={() => setPage(page - 1)}
                disabled={page <= 1}
                className="flex items-center 
                disabled:opacity-40 disabled:cursor-not-allowed
                hover:bg-gray-100"
            >
                <ChevronLeft size={18} />
                Previous
            </button>

            <span className="text-sm text-gray-600">
                Page {page}
            </span>

            <button
                onClick={() => setPage(page + 1)}
                disabled={page >= totalPages}
                className="flex items-center 
                disabled:opacity-40 disabled:cursor-not-allowed
                hover:bg-gray-100"
            >
                Next
                <ChevronRight size={18} />
            </button>

        </div>
    );
}