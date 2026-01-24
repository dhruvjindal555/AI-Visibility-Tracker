import React from "react"

export default function TopCitedPages({ pages }) {
  if (!pages || pages.length === 0) {
    return (
      <div className="border border-black p-4 text-sm text-gray-400">
        No cited pages found.
      </div>
    )
  }

  return (
    <div className="border border-black">

      <div className="p-4 border-b border-black font-semibold">
        Top Cited Pages
      </div>

      <div className="divide-y divide-black">
        {pages.slice(0, 5).map((p, i) => (
          <div key={p.url} className="p-4 grid grid-cols-6 gap-4 text-sm">
            <div className="col-span-1 text-gray-500">
              #{i + 1}
            </div>
            <div className="col-span-4 truncate">
              {p.url}
            </div>
            <div className="col-span-1 text-right font-medium">
              {p.count}
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}