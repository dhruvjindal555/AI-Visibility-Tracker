import React from 'react'
export default function MetricsOverview({ metrics }) {
  return (
    <div className="grid grid-cols-3 gap-6 mb-12">
      <Metric title="Total Mentions" value={metrics.totalMentions} />
      <Metric title="Brands Tracked" value={metrics.perBrandStats.length} />
      <Metric title="Visibility Scope" value="Global" />
    </div>
  )
}

function Metric({ title, value }) {
  return (
    <div className="border border-black p-6">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-3xl font-semibold mt-2">{value}</div>
    </div>
  )
}