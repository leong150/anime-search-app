/**
 * Type definitions for Jikan API v4 responses
 * Documentation: https://docs.api.jikan.moe/
 */

import type {
  Anime,
  AnimeListItem,
  Character,
  AnimeRecommendation,
  JikanPaginatedResponse,
  JikanResponse,
  Filters,
} from '@/types/anime';

export type {
  Anime,
  AnimeListItem,
  Character,
  AnimeRecommendation,
  JikanPaginatedResponse,
  JikanResponse,
  Filters,
};

// ============ API Request Parameters ============

export interface AnimeListParams {
  page?: number;
  limit?: number;
  q?: string; // search query
  type?: string;
  status?: string;
  rating?: string;
  genres?: string; // comma-separated genre IDs
  order_by?: string;
  sort?: 'asc' | 'desc';
  start_date?: string;
  end_date?: string;
  min_score?: number;
  max_score?: number;
  sfw?: boolean;
}

export interface Genre {
  mal_id: number;
  name: string;
  url: string;
  count: number;
}

// ============ API Error Types ============

export class JikanAPIError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public isRateLimit?: boolean
  ) {
    super(message);
    this.name = 'JikanAPIError';
  }
}

export interface APIErrorResponse {
  status: number;
  type: string;
  message: string;
  error: string;
}
