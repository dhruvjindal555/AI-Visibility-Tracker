import React from "react"
import { useState } from "react"
import SideForm from "../components/SideForm.jsx"
import Spinner from "../components/Spinner"
import MetricsOverview from "../components/MetricsOverview"
import Leaderboard from "../components/Leaderboard"
import PromptsGrid from "../components/PromptsGrid"
import TopCitedPages from "../components/TopCitedPage"

export default function Dashboard() {
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(null)

    return (
        <div className="h-screen flex bg-white">

            {loading && <Spinner />}

            {/* LEFT */}
            <div className="w-90">
                <SideForm
                    onResult={setData}
                    onLoading={setLoading}
                    loading={loading}
                />
            </div>

            {/* RIGHT */}
            <div className="flex-1 p-10 overflow-auto">

                <h1 className="text-4xl font-semibold mb-10">
                    <span className="text-brand-gradient">Visibility Dashboard</span>
                </h1>

                {!data && (
                    <div className="text-gray-400">
                        Enter a category and brands to start analysis.
                    </div>
                )}

                {data && data.success && (
                    <div className="space-y-12">

                        {/* Row 1: Metrics */}
                        <MetricsOverview metrics={data.metrics} />

                        {/* Row 2: Leaderboard + Top Cited Pages */}
                        <div className="grid grid-cols-12 gap-8">

                            {/* Leaderboard (smaller) */}
                            <div className="col-span-6">
                                <Leaderboard leaderboard={data.metrics.leaderboard} />
                            </div>

                            {/* Top Cited Pages (bigger) */}
                            <div className="col-span-6">
                                <TopCitedPages pages={data.topCitedPagesOverall} />
                            </div>

                        </div>

                        {/* Row 3: Prompt Cards */}
                        <PromptsGrid perPromptResults={data.perPromptResults} />

                    </div>
                )}

            </div>

        </div>
    )
}