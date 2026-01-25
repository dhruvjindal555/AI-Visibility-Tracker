import React from "react"
import { Link } from "react-router-dom";
export default function Home() {
    return (
        <div className="bg-white">
            <div className="min-h-screen flex flex-col">

                
                {/* NAV */}
                <div className="max-w-7xl mx-auto w-full px-8 py-8 flex items-center justify-between">
                    <div className="text-lg font-semibold tracking-tight">
                        AIVision
                    </div>

                    <div className="flex gap-10 text-sm text-gray-600">
                        <a className="hover:text-black">Product</a>
                        <a className="hover:text-black">Docs</a>
                        <a className="hover:text-black">Pricing</a>
                        <a className="hover:text-black">Login</a>
                    </div>
                </div>

                {/* HERO */}
                <div className="max-w-7xl mx-auto flex flex-col px-8 flex-1 justify-center ">

                    {/* Left */}
                    <div className="">
                        <h1 className="text-[50px] leading-[0.95] font-semibold tracking-tight">
                            <span className="text-brand-gradient">
                                The all-new AI Visibility Tracker
                            </span>
                        </h1>

                        <p className="mt-10 mx-auto text-xl text-gray-600 max-w-xl">
                            Track how visible your product, startup, or brand is across AI search,
                            LLM answers, and modern discovery engines. No fluff. Just signal.
                        </p>

                        <div className="mt-12 justify-center items-center flex mx-auto gap-6">
                            <Link to="/dashboard" className="px-8 py-4 bg-black text-white text-sm font-medium cursor-pointer">
                                Start Tracking
                            </Link>
                            <button className="px-8 py-4 border border-black text-black text-sm font-medium">
                                View Demo
                            </button>
                        </div>
                    </div>



                </div>
            </div>
            {/* GRID SECTION */}
            <div className="max-w-7xl mx-auto px-8 py-24 border-t border-black grid grid-cols-3 gap-12">

                <Feature
                    title="AI Search Index"
                    desc="Know exactly how AI engines see and store your product."
                />

                <Feature
                    title="Prompt Visibility"
                    desc="Track whether your startup appears in real user prompts."
                />

                <Feature
                    title="Competitive Mapping"
                    desc="See who replaces you when you disappear from answers."
                />

            </div>

            {/* FOOTER */}
            <div className="max-w-7xl mx-auto px-8 py-16 border-t border-black flex justify-between text-sm">
                <div>© 2026 AIVision</div>
                <div className="flex gap-8 text-gray-600">
                    <span>Privacy</span>
                    <span>Terms</span>
                    <span>Contact</span>
                </div>
            </div>

        </div>
    )
}

function Metric({ title, value }) {
    return (
        <div className="border border-black p-4 flex flex-col justify-between">
            <div className="text-sm text-gray-500">{title}</div>
            <div className="text-4xl font-semibold">{value}</div>
        </div>
    )
}

function Feature({ title, desc }) {
    return (
        <div>
            <div className="text-xl font-semibold">{title}</div>
            <p className="mt-3 text-gray-600 max-w-sm">{desc}</p>
        </div>
    )
}
