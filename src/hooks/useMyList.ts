import { Anime } from "@/types/anime";
import { DEFAULT_PROGRESS, isWatchStatus, Progress } from "@/types/progress";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useMemo, useState } from "react";
import { Alert } from "react-native";

type Row = {
  id: number;
  title: string;
  image: string | null;
  score: number | null;
  episodes: number | null;
  status: string | null;
  genres: string | null;
  watch_status: string;
  user_score: number | null;
  watched_episodes: number;
  notes: string | null;
};

type Entry = {
  anime: Anime;
  progress: Progress;
};

function rowToEntry(row: Row): Entry {
  return {
    anime: {
      id: row.id,
      title: row.title,
      synopsis: null,
      score: row.score,
      episodes: row.episodes,
      status: row.status,
      image: row.image,
      genres: row.genres ? JSON.parse(row.genres) : [],
    },
    progress: {
      status: isWatchStatus(row.watch_status) ? row.watch_status : "plan",
      score: row.user_score,
      episodesWatched: row.watched_episodes ?? 0,
      notes: row.notes ?? "",
    },
  };
}

export function useMyList() {
  const db = useSQLiteContext();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  const list = useMemo(() => entries.map((e) => e.anime), [entries]);

  const savedIds = useMemo(
    () => new Set(entries.map((e) => e.anime.id)),
    [entries]
  );

  const progressById = useMemo(
    () => new Map(entries.map((e) => [e.anime.id, e.progress])),
    [entries]
  );

  // Lê do banco. Chame quando a tela ganhar foco (useFocusEffect).
  const reload = useCallback(async () => {
    try {
      const rows = await db.getAllAsync<Row>(
        "SELECT * FROM my_list ORDER BY added_at DESC"
      );
      setEntries(rows.map(rowToEntry));
    } catch {
      Alert.alert("Erro", "Não foi possível carregar sua lista.");
    } finally {
      setLoading(false);
    }
  }, [db]);

  const toggle = useCallback(
    async (anime: Anime) => {
      try {
        if (savedIds.has(anime.id)) {
          await db.runAsync("DELETE FROM my_list WHERE id = ?", [anime.id]);
          setEntries((prev) => prev.filter((e) => e.anime.id !== anime.id));
        } else {
          await db.runAsync(
            `INSERT OR REPLACE INTO my_list
              (id, title, image, score, episodes, status, genres, added_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              anime.id,
              anime.title,
              anime.image,
              anime.score,
              anime.episodes,
              anime.status,
              JSON.stringify(anime.genres),
              Date.now(),
            ]
          );
          setEntries((prev) => [
            { anime, progress: DEFAULT_PROGRESS },
            ...prev.filter((e) => e.anime.id !== anime.id),
          ]);
        }
      } catch {
        Alert.alert(
          "Erro",
          "Não foi possível atualizar sua lista. Tente novamente."
        );
      }
    },
    [db, savedIds]
  );

  const updateProgress = useCallback(
    async (id: number, progress: Progress): Promise<boolean> => {
      try {
        await db.runAsync(
          `UPDATE my_list
             SET watch_status = ?, user_score = ?, watched_episodes = ?, notes = ?
           WHERE id = ?`,
          [
            progress.status,
            progress.score,
            progress.episodesWatched,
            progress.notes || null,
            id,
          ]
        );
        setEntries((prev) =>
          prev.map((e) => (e.anime.id === id ? { ...e, progress } : e))
        );
        return true;
      } catch {
        Alert.alert(
          "Erro",
          "Não foi possível salvar o progresso. Tente novamente."
        );
        return false;
      }
    },
    [db]
  );

  return {
    list,
    savedIds,
    progressById,
    loading,
    reload,
    toggle,
    updateProgress,
  };
}