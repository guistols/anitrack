import { AniListError, searchAnime } from "@/services/anilist";
import { Anime } from "@/types/anime";
import { useEffect, useState } from "react";

const DEBOUNCE_MS = 500;
const MIN_CHARS = 3;

export function useAnimeSearch(query: string) {
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const term = query.trim();

    if (term.length < MIN_CHARS) {
      setResults([]);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await searchAnime(term, controller.signal);
        setResults(data);
      } catch (e) {
        if (controller.signal.aborted) return;

        setResults([]);
        setError(
          e instanceof AniListError
            ? e.message
            : "Não foi possível carregar os animes."
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return { results, loading, error, minChars: MIN_CHARS };
}