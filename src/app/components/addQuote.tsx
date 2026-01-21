"use client"
import { useState } from "react"

export default function AddQuote() {
  const [quote, setQuote] = useState("")

  async function addQuotes() {
    await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quote }),
    })

    setQuote("")
    location.reload()
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-3">
        Add a Quote
      </h2>

      <input
        type="text"
        value={quote}
        onChange={(e) => setQuote(e.target.value)}
        placeholder="Enter your quote..."
        className="w-full border p-2 rounded mb-3 text-black"
      />

      <button
        onClick={addQuotes}
        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
      >
        Submit
      </button>
    </div>
  )
}
