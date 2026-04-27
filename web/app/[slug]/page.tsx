"use client";

import { useEffect, useState } from "react";
import { getLink } from "../lib/api";

type SlugPageProps = {
  params: Promise<{ slug: string }>;
};

export default function SlugPage({ params }: SlugPageProps) {
  const [slug, setSlug] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const resolved = await params;
        setSlug(resolved.slug);

        const data = await getLink(resolved.slug);
        setResult(JSON.stringify(data, null, 2));
        if (data?.original_url) {
          window.location.replace(data.original_url);
          return;
        }
      } catch (e) {
        setError("Failed to fetch slug data.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [params]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-50 p-6">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow">
        <h1 className="text-xl font-semibold text-black mb-2">Slug Page</h1>
        <p className="text-sm text-zinc-700 mb-4">Slug: {slug || "..."}</p>

        {loading && <p className="text-sm text-zinc-700">Loading...</p>}
        {error && <p className="text-sm text-red-600">{error}</p>}

        {result && (
          <pre className="mt-3 text-xs text-black bg-zinc-100 p-3 rounded overflow-x-auto">
            {result}
          </pre>
        )}
      </div>
    </main>
  );
}
