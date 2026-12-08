export type Anime = {
  id: number;
  title: string;
  synopsis: string | null;
  score: number | null; // de 0 a 10
  episodes: number | null;
  status: string | null;
  image: string | null;
  genres: string[];
};