"use client";

import { FormEvent, useState } from "react";
import { createLink } from "./lib/api";

export default function Home() {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!value.trim()) {
      setError("Please enter a URL.");
      return;
    }

    try {
      setLoading(true);
      const data = await createLink(value.trim());
      // adjust this key based on your backend response shape
      setResult(JSON.stringify(data, null, 2));
      setValue("");
    } catch (err: unknown) {
      setError("Failed to create link. Check API/server logs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-50 p-6">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <h1 className="text-xl font-semibold text-black mb-4">Create Short Link</h1>

        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter original URL"
            className="w-full rounded-md border border-zinc-300 
            text-gray-700 px-3 py-2 outline-none focus:ring-2 focus:ring-zinc-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-black text-white px-4 py-2 disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        {result && (
          <pre className="mt-3 text-xs text-black bg-zinc-100 p-3 rounded overflow-x-auto">
            {result}
          </pre>
        )}
      </div>
    </main>
  );
}
