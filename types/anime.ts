/**
 * Shared TypeScript types for the Anime Search App
 */

// ============ Anime Types ============

export interface AnimeListItem {
  mal_id: number;
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  images: {
    jpg: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
    webp: {
      image_url: string;
      small_image_url: string;
      large_image_url: string;
    };
  };
  score: number | null;
  type: string | null;
  episodes: number | null;
  status: string;
  year: number | null;
}

export interface Anime extends AnimeListItem {
  title_synonyms: string[];
  synopsis: string | null;
  background: string | null;
  season: string | null;
  scored_by: number | null;
  rank: number | null;
  popularity: number | null;
  members: number | null;
  favorites: number | null;
  rating: string | null;
  source: string | null;
  duration: string | null;
  aired: {
    from: string | null;
    to: string | null;
    string: string;
  };
  broadcast: {
    day: string | null;
    time: string | null;
    timezone: string | null;
    string: string | null;
  };
  producers: NamedEntity[];
  licensors: NamedEntity[];
  studios: NamedEntity[];
  genres: NamedEntity[];
  themes: NamedEntity[];
  demographics: NamedEntity[];
  trailer: {
    youtube_id: string | null;
    url: string | null;
    embed_url: string | null;
  };
}

export interface NamedEntity {
  mal_id: number;
  type: string;
  name: string;
  url: string;
}

export interface Character {
  character: {
    mal_id: number;
    url: string;
    images: {
      jpg: {
        image_url: string;
      };
      webp: {
        image_url: string;
        small_image_url: string;
      };
    };
    name: string;
  };
  role: string;
  voice_actors: VoiceActor[];
}

export interface VoiceActor {
  person: {
    mal_id: number;
    url: string;
    images: {
      jpg: {
        image_url: string;
      };
    };
    name: string;
  };
  language: string;
}

export interface AnimeRecommendation {
  entry: {
    mal_id: number;
    url: string;
    images: {
      jpg: {
        image_url: string;
        small_image_url: string;
        large_image_url: string;
      };
      webp: {
        image_url: string;
        small_image_url: string;
        large_image_url: string;
      };
    };
    title: string;
  };
  votes: number;
}

// ============ Filter Types ============

export type AnimeType = 'tv' | 'movie' | 'ova' | 'special' | 'ona' | 'music';
export type AnimeStatus = 'airing' | 'complete' | 'upcoming';
export type AnimeRating = 'g' | 'pg' | 'pg13' | 'r17' | 'r' | 'rx';
export type SortOption = 'popularity' | 'score' | 'title' | 'start_date' | 'end_date';
export type SortOrder = 'asc' | 'desc';

export interface Filters {
  search: string;
  genres: number[];
  type: AnimeType | null;
  status: AnimeStatus | null;
  rating: AnimeRating | null;
  yearFrom: number | null;
  yearTo: number | null;
  sort: SortOption;
  order: SortOrder;
}

// ============ Pagination Types ============

export interface PaginationState {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  hasNextPage: boolean;
}

// ============ Redux State Types ============

export interface AnimeState {
  list: {
    items: AnimeListItem[];
    loading: boolean;
    error: string | null;
  };
  details: {
    data: Anime | null;
    characters: Character[];
    recommendations: AnimeRecommendation[];
    loading: boolean;
    error: string | null;
  };
}

export type FiltersState = Filters;

export type PaginationStateRedux = PaginationState;

// ============ API Response Types ============

export interface JikanPaginatedResponse<T> {
  pagination: {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
    items: {
      count: number;
      total: number;
      per_page: number;
    };
  };
  data: T[];
}

export interface JikanResponse<T> {
  data: T;
}
