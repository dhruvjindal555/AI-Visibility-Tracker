import React from "react"

export default function Leaderboard({ leaderboard }) {
  return (
    <div className="border border-black mb-12">

      {/* Title */}
      <div className="p-4 border-b border-black font-semibold">
        Leaderboard
      </div>

      {/* Header Row */}
      <div className="grid grid-cols-4 p-4 border-b border-black text-sm text-gray-600">
        <div>Rank</div>
        <div>Brand</div>
        <div>Mentions</div>
        <div>Citation Share</div>
      </div>

      {/* Rows */}
      {leaderboard.map((b, i) => (
        <div
          key={b.brand}
          className="grid grid-cols-4 p-4 border-b border-black last:border-b-0"
        >
          <div>{i + 1}</div>
          <div className="font-medium">{b.brand}</div>
          <div>{b.mentions}</div>
          <div>{(b.citationShare * 100).toFixed(1)}%</div>
        </div>
      ))}
    </div>
  )
}