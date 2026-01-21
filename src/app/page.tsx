import AddQuote from "./components/addQuote"
import DeleteQuote from "./components/deletequote"
type Quote = {
  id: number
  quote: string
}

export default async function Home() {
  const res = await fetch("http://localhost:3000/api/quotes", {
    cache: "no-store",
  })

  const data: Quote[] = await res.json()

  return (
    <main className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-2xl p-6">
        
        <h1 className="text-3xl font-bold text-center mb-6">
          Quote App
        </h1>

        <AddQuote />

      
        <div className="mt-8 space-y-4">
          {data.length === 0 && (
            <p className="text-gray-500 text-center">
              No quotes yet
            </p>
          )}

          {data.map((q) => (
            <div
              key={q.id}
              className="bg-white p-4 rounded-lg shadow"
            >
              <p className="text-lg italic text-gray-800">
                “{q.quote}”
              </p>

              <DeleteQuote id={q.id} />
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
