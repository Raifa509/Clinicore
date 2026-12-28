import React from 'react'
import { Search, X } from 'lucide-react'

export default function SearchBox({ search, setSearch }) {
  return (
    <>
      <div className='relative'>
        <Search size={16} className="absolute top-2.5 left-3 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or username"
          className="px-8 py-2 border border-primary/10 w-150 rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"
        />
      {
        search &&   <X size={16} className="absolute top-2.5 right-3 text-gray-400 cursor-pointer" onClick={()=>setSearch("")}/>
      }
      </div>
    </>
  )
}
