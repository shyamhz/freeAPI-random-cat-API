import { useEffect, useRef, useState } from "react";
import Button from "./components/Button";
import Card from "./components/Card";
import Status from "./components/Status";
import { fetchJson } from "./lib/fetchJson";

const ENDPOINT = "https://api.freeapi.app/api/v1/public/cats/cat/random";

function getErrorMessage(err) {
  if (!err) return "Something went wrong.";
  if (typeof err === "string") return err;
  if (err?.name === "AbortError") return "Request cancelled.";
  if (err?.message) return err.message;
  return "Something went wrong.";
}

export default function App() {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const controllerRef = useRef(null);

  async function loadCat() {
    controllerRef.current?.abort?.();
    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError("");

    try {
      const json = await fetchJson(ENDPOINT, { signal: controller.signal });
      const data = json?.data;
      if (!json?.success || !data || typeof data !== "object") {
        throw new Error("Unexpected API response.");
      }
      if (!data.image || typeof data.image !== "string") {
        throw new Error("Cat image missing in response.");
      }

      setCat({
        id: data.id,
        name: data.name,
        origin: data.origin,
        temperament: data.temperament,
        image: data.image,
        wikipedia_url: data.wikipedia_url,
      });
    } catch (e) {
      if (e?.name === "AbortError") return;
      setError(getErrorMessage(e));
      setCat(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCat();
    return () => controllerRef.current?.abort?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-dvh">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <header className="mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
            FreeAPI • Random Cat
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">
            Cat Viewer
          </h1>
          <p className="mt-1 text-sm text-white/70">
            Fetch a random cat image and a few details.
          </p>
        </header>

        <div className="space-y-4">
          {error ? (
            <Status title="Request failed" message={error} tone="error" />
          ) : null}

          <Card className="p-0 overflow-hidden">
            {loading ? (
              <div className="aspect-[4/3] w-full animate-pulse bg-white/10" />
            ) : cat ? (
              <img
                src={cat.image}
                alt={cat.name ? `Cat: ${cat.name}` : "Random cat"}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="p-5">
                <Status
                  title="No data"
                  message="Try fetching again."
                  tone="info"
                />
              </div>
            )}

            <div className="p-5 border-t border-white/10">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-base font-medium text-white/90">
                    {cat?.name ?? "Unknown breed"}
                  </div>
                  <div className="mt-0.5 text-sm text-white/60">
                    {cat?.origin ? `Origin: ${cat.origin}` : "Origin: —"}
                  </div>
                </div>
                {cat?.wikipedia_url ? (
                  <a
                    className="text-sm text-violet-300 hover:text-violet-200"
                    href={cat.wikipedia_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Wiki
                  </a>
                ) : null}
              </div>

              {cat?.temperament ? (
                <p className="mt-3 line-clamp-2 text-sm text-white/70">
                  {cat.temperament}
                </p>
              ) : null}

              <div className="mt-4 flex items-center gap-2">
                <Button type="button" onClick={loadCat} disabled={loading}>
                  {loading ? "Fetching…" : "New cat"}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setError("")}
                  disabled={loading || !error}
                >
                  Clear error
                </Button>
              </div>
            </div>
          </Card>

          <footer className="pt-2 text-xs text-white/40">
            Endpoint: <span className="font-mono">{ENDPOINT}</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
