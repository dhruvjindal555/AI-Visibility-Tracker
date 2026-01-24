import React from "react"

export default function PromptsGrid({ perPromptResults }) {
  return (
    <div className="mt-16">
      <h2 className="text-2xl font-semibold mb-6">
        <span className="text-brand-gradient">Per-Prompt Analysis</span>
      </h2>

      <div className="grid grid-cols-1 gap-8">
        {perPromptResults.map((p, index) => (
          <PromptCard key={index} promptData={p} index={index} />
        ))}
      </div>
    </div>
  )
}

function PromptCard({ promptData, index }) {
  const {
    prompt,
    brandMentions,
    mentionedBrands,
    sources,
    topCitedPages
  } = promptData

  const totalMentionsInPrompt = Object.values(brandMentions).reduce(
    (a, b) => a + b,
    0
  )

  return (
    <div className="border border-black">

      {/* Header */}
      <div className="p-4 border-b border-black flex justify-between items-start">
        <div>
          <div className="text-xs text-gray-500">Prompt {index + 1}</div>
          <div className="font-semibold mt-1 max-w-4xl">
            {prompt}
          </div>
        </div>
        <div className="text-sm text-gray-500">
          Total mentions: {totalMentionsInPrompt}
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-3 gap-0">

        {/* Brand Mentions */}
        <div className="border-r border-black p-4">
          <div className="text-sm font-semibold mb-3">Brand Mentions</div>

          <div className="space-y-2">
            {Object.entries(brandMentions).map(([brand, count]) => (
              <div key={brand} className="flex justify-between text-sm">
                <span>{brand}</span>
                <span className="font-medium">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mentioned Brands */}
        <div className="border-r border-black p-4">
          <div className="text-sm font-semibold mb-3">Mentioned Brands</div>

          {mentionedBrands.length === 0 ? (
            <div className="text-sm text-gray-400">None mentioned</div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {mentionedBrands.map(b => (
                <span
                  key={b}
                  className="text-xs border border-black px-2 py-1"
                >
                  {b}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Sources */}
        <div className="p-4">
          <div className="text-sm font-semibold mb-3">Sources</div>

          {sources.length === 0 ? (
            <div className="text-sm text-gray-400">No sources found</div>
          ) : (
            <ul className="space-y-1 text-sm">
              {sources.slice(0, 6).map((s, i) => (
                <li key={i} className="truncate">
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>

      {/* Footer */}
      <div className="border-t border-black p-4 text-sm text-gray-500">
        Cited pages: {topCitedPages.length}
      </div>

    </div>
  )
}