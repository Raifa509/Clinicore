
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({
  page,
  setPage,
  totalCount,
  pageSize = 5
}) {

  const totalPages = Math.ceil(totalCount / pageSize)

  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-end gap-3 ">

      <button
        type="button"
        onClick={() => setPage(page - 1)}
        disabled={page <= 1}
        className="flex items-center rounded-full gap-1 px-2 py-2  disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 cursor-pointer"
      >
        <ChevronLeft size={18} />
      
      </button>

      <span className="text-sm text-gray-600">
        Page {page} 
      </span>

      <button
        type="button"
        onClick={() => setPage(page + 1)}
        disabled={page >= totalPages}
        className="flex items-center gap-1 rounded-full px-2 py-2  disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 cursor-pointer"
      >
       
        <ChevronRight size={18} />
      </button>

    </div>
  )
}
