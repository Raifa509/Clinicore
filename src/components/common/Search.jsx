import React from 'react'
import { Search } from 'lucide-react'

export default function SearchBox() {
  return (
    <>
   <div className='relative'>
    <Search size={16} className="absolute top-2.5 left-3 text-gray-400"/>
     <input
  type="text"
  placeholder="Search by name or username"
  className="px-8 py-2 border border-primary/10 w-150 rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"
/>

   </div>
    </>
  )
}
