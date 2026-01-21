"use client";

// eslint-disable-next-line @next/next/no-async-client-component
export default  function DeleteQuote({ id }: { id: number }) {
    async function deleteQuote() {
        await fetch(`/api/quotes/${id}`, { method: "DELETE" });

        location.reload();
    }

    return (
        <button
            onClick={deleteQuote}
            className="mt-2 text-sm text-red-600 hover:underline"
        >
            Delete
        </button>
    );
}
