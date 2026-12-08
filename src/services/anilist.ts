import { Anime } from "@/types/anime";

const API_URL = "https://graphql.anilist.co";
const TIMEOUT_MS = 10000;

export class AniListError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "AniListError";
    this.status = status;
  }
}

type RawMedia = {
  id: number;
  title: { romaji: string | null; english: string | null };
  description: string | null;
  averageScore: number | null; // 0 a 100
  episodes: number | null;
  status: string | null;
  genres: string[] | null;
  coverImage: { large: string | null } | null;
};

const STATUS_PT: Record<string, string> = {
  FINISHED: "Finalizado",
  RELEASING: "Em exibição",
  NOT_YET_RELEASED: "Em breve",
  CANCELLED: "Cancelado",
  HIATUS: "Em hiato",
};

function cleanDescription(text: string | null): string | null {
  if (!text) return null;
  return text
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function toAnime(media: RawMedia): Anime {
  return {
    id: media.id,
    title: media.title.english ?? media.title.romaji ?? "Sem título",
    synopsis: cleanDescription(media.description),
    score: media.averageScore ? Math.round(media.averageScore) / 10 : null,
    episodes: media.episodes,
    status: media.status ? STATUS_PT[media.status] ?? media.status : null,
    image: media.coverImage?.large ?? null,
    genres: media.genres ?? [],
  };
}

async function request<T>(
  query: string,
  variables: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  const controller = new AbortController();
  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort);
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  let res: Response;

  try {
    res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ query, variables }),
      signal: controller.signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;

    if (controller.signal.aborted) {
      throw new AniListError(
        "A API demorou demais para responder. Tente novamente."
      );
    }

    throw new AniListError("Sem conexão ou serviço indisponível.");
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }

  if (res.status === 429) {
    throw new AniListError(
      "Muitas requisições. Aguarde um instante e tente de novo.",
      429
    );
  }

  if (res.status === 404) {
    throw new AniListError("Anime não encontrado.", 404);
  }

  let json: any;
  try {
    json = await res.json();
  } catch {
    throw new AniListError(
      `Erro ao consultar a AniList (${res.status}).`,
      res.status
    );
  }

  if (!res.ok || json.errors) {
    throw new AniListError(
      json.errors?.[0]?.message ?? `Erro ao consultar a AniList (${res.status}).`,
      res.status
    );
  }

  return json.data as T;
}

const MEDIA_FIELDS = `
  id
  title { romaji english }
  description(asHtml: false)
  averageScore
  episodes
  status
  genres
  coverImage { large }
`;

type PageResponse = { Page: { media: RawMedia[] } };

export async function searchAnime(
  search: string,
  signal?: AbortSignal
): Promise<Anime[]> {
  const query = `
    query ($search: String, $perPage: Int) {
      Page(page: 1, perPage: $perPage) {
        media(search: $search, type: ANIME, sort: SEARCH_MATCH, isAdult: false) {
          ${MEDIA_FIELDS}
        }
      }
    }
  `;

  const data = await request<PageResponse>(
    query,
    { search, perPage: 15 },
    signal
  );
  return data.Page.media.map(toAnime);
}

export async function getAnimeById(
  id: number,
  signal?: AbortSignal
): Promise<Anime> {
  const query = `
    query ($id: Int) {
      Media(id: $id, type: ANIME) {
        ${MEDIA_FIELDS}
      }
    }
  `;

  const data = await request<{ Media: RawMedia }>(query, { id }, signal);
  return toAnime(data.Media);
}

export async function getTopAnime(signal?: AbortSignal): Promise<Anime[]> {
  const query = `
    query ($perPage: Int) {
      Page(page: 1, perPage: $perPage) {
        media(type: ANIME, sort: SCORE_DESC, isAdult: false) {
          ${MEDIA_FIELDS}
        }
      }
    }
  `;

  const data = await request<PageResponse>(query, { perPage: 15 }, signal);
  return data.Page.media.map(toAnime);
}

export async function getTrendingAnime(signal?: AbortSignal): Promise<Anime[]> {
  const query = `
    query ($perPage: Int) {
      Page(page: 1, perPage: $perPage) {
        media(type: ANIME, sort: TRENDING_DESC, isAdult: false) {
          ${MEDIA_FIELDS}
        }
      }
    }
  `;

  const data = await request<PageResponse>(query, { perPage: 15 }, signal);
  return data.Page.media.map(toAnime);
}