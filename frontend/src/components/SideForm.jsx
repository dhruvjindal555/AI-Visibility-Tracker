import React from 'react'
import { useForm } from "react-hook-form"
import { Link } from 'react-router-dom'
import { toast } from "react-toastify"
export default function SideForm({ onResult, onLoading, loading }) {
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    const category = data.category.trim()
    const brands = data.brands
      .split(",")
      .map(b => b.trim())
      .filter(Boolean)

    if (brands.length === 0) {
      toast.error("Please enter at least one valid brand.")
      return
    }

    onLoading(true)
    const loadingToast = toast.loading("Running AI analysis...")

    try {
      const res = await fetch("https://ai-visibility-tracker-bhwo.onrender.com/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, brands })
      })

      let json = null
      try {
        json = await res.json()
      } catch {
        json = null
      }

      // ---- STATUS CODE HANDLING ----
      if (res.status === 200) {
        toast.update(loadingToast, {
          render: "Analysis completed",
          type: "success",
          isLoading: false,
          autoClose: 2000
        })

        onResult(json)
        return
      }

      if (res.status === 400) {
        throw new Error(json?.error || "Invalid input")
      }

      if (res.status === 503) {
        throw new Error(json?.error || "AI service unavailable")
      }

      if (res.status === 500) {
        throw new Error(json?.error || "Server error")
      }

      throw new Error("Unexpected server response")

    } catch (err) {
      console.error(err)

      let message = err.message || "Something went wrong"

      if (err.message === "Failed to fetch") {
        message = "Cannot connect to server."
      }

      toast.update(loadingToast, {
        render: message,
        type: "error",
        isLoading: false,
        autoClose: 5000
      })

    } finally {
      onLoading(false)
    }
  }

  return (
    <div className="p-6 border-r border-black h-full flex flex-col">

      <div className="mb-10">
        <div className="text-xl font-semibold">
          <span className="text-brand-gradient">AI Visibility</span>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Enter a category and brands.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 flex flex-col flex-1">

        <div>
          <label className="block text-sm mb-2 text-gray-600">Category</label>
          <input
            {...register("category", { required: true })}
            className="w-full border border-black px-4 py-3 text-sm outline-none"
            placeholder="smartphones"
          />
          {errors.category && (
            <p className="text-xs text-red-500 mt-1">Category is required</p>
          )}
        </div>

        <div>
          <label className="block text-sm mb-2 text-gray-600">Brands</label>
          <textarea
            {...register("brands", { required: true })}
            rows={5}
            className="w-full border border-black px-4 py-3 text-sm outline-none resize-none"
            placeholder="Apple, Samsung, Nothing, OnePlus"
          />
          <p className="text-xs text-gray-500 mt-2">
            Enter brand names in comma-separated format.
          </p>
          {errors.brands && (
            <p className="text-xs text-red-500 mt-1">Brands are required</p>
          )}
        </div>

        <div className="flex-1" />
        <div className="space-y-4">

          {/* Primary Action */}
          <button
            type="submit"
            disabled={loading}
            className={`
      w-full py-4 border border-black text-sm font-medium transition cursor-pointer
      ${loading
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-black text-white hover:bg-white hover:text-black"}
    `}
          >
            {loading ? "Analyzing..." : "Run Analysis"}
          </button>

          {/* Secondary Action */}
          <Link
            to="/"
            className="
      block w-full py-4 border border-black text-sm font-medium text-center transition
      bg-white text-black hover:bg-black hover:text-white
    "
          >
            Back to Home
          </Link>

        </div>

      </form>

    </div>
  )
}