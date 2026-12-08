export type WatchStatus = "completed" | "watching" | "plan";

export type Progress = {
  status: WatchStatus;
  score: number | null; 
  episodesWatched: number;
  notes: string;
};

export const WATCH_STATUS_OPTIONS: { value: WatchStatus; label: string }[] = [
  { value: "completed", label: "Finalizado" },
  { value: "watching", label: "Assistindo" },
  { value: "plan", label: "Quero assistir" },
];

export const WATCH_STATUS_LABEL: Record<WatchStatus, string> = {
  completed: "Finalizado",
  watching: "Assistindo",
  plan: "Quero assistir",
};

// Progresso inicial de todo anime recém-adicionado à lista
export const DEFAULT_PROGRESS: Progress = {
  status: "plan",
  score: null,
  episodesWatched: 0,
  notes: "",
};

export function isWatchStatus(value: unknown): value is WatchStatus {
  return value === "completed" || value === "watching" || value === "plan";
}