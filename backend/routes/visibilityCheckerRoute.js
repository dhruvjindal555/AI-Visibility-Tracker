import express from "express"
import { GoogleGenAI } from "@google/genai";
import "dotenv/config"

const router = express.Router()
const ai = new GoogleGenAI({});

const PROMPTS = [
    "Which companies are the market leaders in {category}? Please include sources.",
    "What are the best {category} tools or products? Please include sources or website links."
    // ,
    // "What are the most recommended {category} solutions for businesses? Include sources or links.",
    // "What are some popular alternatives in the {category} space? Include sources.",
    // "Which {category} startups or products are growing fast? Include sources.",
    // "How do people usually choose a {category} tool and which ones are mentioned most? Include sources."
]

// ---- Helpers ----
function normalize(text) {
    return text.toLowerCase()
}

// Extract mentions count per brand from text
function countBrandMentions(text, brands) {
    const lower = normalize(text)
    const result = {}

    for (const brand of brands) {
        const b = normalize(brand)
        const matches = lower.match(new RegExp(`\\b${b}\\b`, "g"))
        result[brand] = matches ? matches.length : 0
    }

    return result
}

// ---- Metrics Engine (easy to change later) ----
function computeMetrics({ brands, perPromptResults }) {
    const brandTotals = {}
    brands.forEach(b => brandTotals[b] = 0)

    let totalMentions = 0

    for (const promptResult of perPromptResults) {
        for (const brand of brands) {
            const c = promptResult.brandMentions[brand] || 0
            brandTotals[brand] += c
            totalMentions += c
        }
    }

    // Per brand stats
    const perBrandStats = brands.map(brand => {
        const mentions = brandTotals[brand]
        const citationShare = totalMentions === 0 ? 0 : mentions / totalMentions

        return {
            brand,
            mentions,
            citationShare,
            visibilityScore: mentions
        }
    })

    // Leaderboard
    const leaderboard = [...perBrandStats].sort((a, b) => b.mentions - a.mentions)

    return {
        totalMentions,
        perBrandStats,
        leaderboard
    }
}

function extractUrls(text) {
    if (!text || typeof text !== 'string') return [];
    // console.log("url extraction text", text);

    const urlRegex = /(https?:\/\/[^\s\)\]\}<>"]+)/g
    const matches = text.match(urlRegex) || [];

    if (!matches) return {};

    console.log("matches", matches);


    return [... new Set(matches)];

}

function extractDomain(urls) {
    if (!Array.isArray(urls)) return [];

    console.log("extraction domains", urls);
    return urls.map(url => {
        try {
            return new URL(url).hostname;
        } catch {
            return null;
        }
    }).filter(Boolean)
}

async function runPrompt(prompt) {
    try {
        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt,
        });
        return result.text
    } catch (err) {
        console.error("runPrompt", err)
        if (err.status == 503) {
            throw new Error("MODEL_OVERLOADED")
        }
        if (err.status == 429) {
            throw new Error("LIMIT_EXCEED")
        }
        throw new Error("GEMINI_FAILED")
    }
}
// ---- Route ----
router.post("/", async (req, res) => {
    try {
        const { category, brands } = req.body

        // ---- Validation ----
        if (!category || typeof category !== "string") {
            return res.status(400).json({
                success: false,
                error: "category must be a non-empty string"
            })
        }

        if (!Array.isArray(brands) || brands.length === 0) {
            return res.status(400).json({
                success: false,
                error: "brands must be a non-empty array of strings"
            })
        }

        for (const b of brands) {
            if (typeof b !== "string" || !b.trim()) {
                return res.status(400).json({
                    success: false,
                    error: "each brand must be a non-empty string"
                })
            }
        }

        // ---- Gemini model ----

        const perPromptResults = []

        // ---- Run prompts ----
        for (const rawPrompt of PROMPTS) {
            const prompt = rawPrompt.replace("{category}", category)

            //   const result = await model.generateContent(prompt)
            console.log(
                "%cRunning prompt:",
                "color: purple; font-weight: bold;",
                prompt
            );
            let text = ""
            try {
                text = await runPrompt(prompt)
            } catch (err) {
                throw err
            }
            const topCitedPages = extractUrls(text);
            const sources = extractDomain(topCitedPages);
            const brandMentions = countBrandMentions(text, brands)

            // Check which brands were mentioned in this prompt
            const mentionedBrands = Object.keys(brandMentions).filter(
                b => brandMentions[b] > 0
            )

            perPromptResults.push({
                prompt,
                responseText: text,
                brandMentions,
                mentionedBrands,
                topCitedPages,
                sources
            })
        }

        const allPages = perPromptResults.flatMap(p => p.topCitedPages);
        const pageCounts = {};

        for (const url of allPages) {
            pageCounts[url] = (pageCounts[url] || 0) + 1;
        }


        const topCitedPagesOverall = Object.entries(pageCounts)
            .sort((a, b) => b[1] - a[1])
            .map(([url, count]) => ({ url, count }))
            .slice(0, 10)

        // ---- Compute metrics ----
        const metrics = computeMetrics({
            brands,
            perPromptResults
        })

        // ---- Final Response ----
        return res.json({
            success: true,
            meta: {
                category,
                brands,
                promptsTracked: PROMPTS.length
            },
            metrics: {
                totalMentions: metrics.totalMentions,
                leaderboard: metrics.leaderboard,
                perBrandStats: metrics.perBrandStats
            },
            perPromptResults,
            topCitedPagesOverall
        })

    } catch (err) {
        console.error("final response",err)
        if (err.message === "MODEL_OVERLOADED") {
            return res.status(503).json({
                success: false,
                error: "Model is overloaded. Please try again later.",

            })
        }
        if (err.message === "LIMIT_EXCEED") {
            return res.status(503).json({
                success: false,
                error: "You exceeded your current quota, please check your plan and billing details.",

            })
        }
        if (err.message === "GEMINI_FAILED") {
            return res.status(500).json({
                success: false,
                error: "AI Provider faild.",

            })
        }
        return res.status(500).json({
            success: false,
            error: "Internal server error",
            details: err.message
        })
    }
})

export default router