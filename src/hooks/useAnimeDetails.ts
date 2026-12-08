import { AniListError, getAnimeById } from "@/services/anilist";
import { Anime } from "@/types/anime";
import { useCallback, useEffect, useState } from "react";

export function useAnimeDetails(id: number | null) {
  const [anime, setAnime] = useState<Anime | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (id === null) {
      setError("Anime inválido.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    setLoading(true);
    setError(null);

    getAnimeById(id, controller.signal)
      .then(setAnime)
      .catch((e) => {
        if (controller.signal.aborted) return;

        setError(
          e instanceof AniListError
            ? e.message
            : "Não foi possível carregar os detalhes."
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [id, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { anime, loading, error, retry };
}