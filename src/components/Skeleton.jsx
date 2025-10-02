import React from "react"

const Skeleton = () => {
  return (
    <div className="w-[280px] h-[500px] bg-gray-200 animate-pulse rounded-lg p-4 flex flex-col">
      {/* Image placeholder */}
      <div className="h-[220px] bg-gray-300 rounded-md"></div>

      {/* Title placeholder */}
      <div className="mt-4 h-6 bg-gray-300 rounded w-3/4"></div>

      {/* Description lines */}
      <div className="mt-2 h-4 bg-gray-300 rounded w-full"></div>
      <div className="mt-2 h-4 bg-gray-300 rounded w-5/6"></div>
      <div className="mt-2 h-4 bg-gray-300 rounded w-2/3"></div>

      {/* Price + button */}
      <div className="mt-auto flex items-center gap-3">
        <div className="h-6 w-16 bg-gray-300 rounded"></div>
        <div className="h-8 w-full bg-gray-300 rounded"></div>
      </div>
    </div>
  )
}

export default Skeleton