/**
 * Jikan API v4 Client
 * Documentation: https://docs.api.jikan.moe/
 * 
 * Rate Limits:
 * - 3 requests per second
 * - 60 requests per minute
 */

import type {
  Anime,
  AnimeListItem,
  Character,
  AnimeRecommendation,
  JikanPaginatedResponse,
  JikanResponse,
  Filters,
} from './types';
import { JikanAPIError } from './types';

const JIKAN_BASE_URL = 'https://api.jikan.moe/v4';

// Rate limiting configuration
const RATE_LIMIT = {
  requestsPerSecond: 3,
  requestsPerMinute: 60,
};

class RateLimiter {
  private requestTimestamps: number[] = [];
  
  async waitForSlot(): Promise<void> {
    const now = Date.now();
    
    // Remove timestamps older than 1 minute
    this.requestTimestamps = this.requestTimestamps.filter(
      timestamp => now - timestamp < 60000
    );
    
    // Check per-second limit (last 1 second)
    const recentRequests = this.requestTimestamps.filter(
      timestamp => now - timestamp < 1000
    );
    
    if (recentRequests.length >= RATE_LIMIT.requestsPerSecond) {
      const oldestRecent = Math.min(...recentRequests);
      const waitTime = 1000 - (now - oldestRecent);
      await new Promise(resolve => setTimeout(resolve, waitTime));
      return this.waitForSlot();
    }
    
    // Check per-minute limit
    if (this.requestTimestamps.length >= RATE_LIMIT.requestsPerMinute) {
      const oldest = Math.min(...this.requestTimestamps);
      const waitTime = 60000 - (now - oldest);
      await new Promise(resolve => setTimeout(resolve, waitTime));
      return this.waitForSlot();
    }
    
    this.requestTimestamps.push(now);
  }
}

const rateLimiter = new RateLimiter();

/**
 * Fetch with retry logic and error handling
 */
async function fetchWithRetry(
  url: string,
  retries = 3,
  backoff = 1000
): Promise<Response> {
  await rateLimiter.waitForSlot();
  
  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });
    
    if (!response.ok) {
      if (response.status === 429) {
        // Rate limit exceeded
        if (retries > 0) {
          await new Promise(resolve => setTimeout(resolve, backoff));
          return fetchWithRetry(url, retries - 1, backoff * 2);
        }
        throw new JikanAPIError(
          'Rate limit exceeded. Please try again later.',
          429,
          true
        );
      }
      
      if (response.status === 404) {
        throw new JikanAPIError('Resource not found', 404);
      }
      
      if (response.status >= 500) {
        // Server error - retry
        if (retries > 0) {
          await new Promise(resolve => setTimeout(resolve, backoff));
          return fetchWithRetry(url, retries - 1, backoff * 2);
        }
        throw new JikanAPIError('Server error. Please try again later.', response.status);
      }
      
      throw new JikanAPIError(`API request failed: ${response.statusText}`, response.status);
    }
    
    return response;
  } catch (error) {
    if (error instanceof JikanAPIError) {
      throw error;
    }
    
    // Network error - retry
    if (retries > 0) {
      await new Promise(resolve => setTimeout(resolve, backoff));
      return fetchWithRetry(url, retries - 1, backoff * 2);
    }
    
    throw new JikanAPIError(
      'Network error. Please check your connection and try again.'
    );
  }
}

/**
 * Build query string from filters
 */
function buildQueryString(filters: Partial<Filters>, page: number): string {
  const params = new URLSearchParams();
  
  params.append('page', page.toString());
  params.append('limit', '25');
  
  if (filters.search) {
    params.append('q', filters.search);
  }
  
  if (filters.type) {
    params.append('type', filters.type);
  }
  
  if (filters.status) {
    params.append('status', filters.status);
  }
  
  if (filters.rating) {
    params.append('rating', filters.rating);
  }
  
  if (filters.genres && filters.genres.length > 0) {
    params.append('genres', filters.genres.join(','));
  }
  
  if (filters.yearFrom) {
    params.append('start_date', `${filters.yearFrom}-01-01`);
  }
  
  if (filters.yearTo) {
    params.append('end_date', `${filters.yearTo}-12-31`);
  }
  
  if (filters.sort) {
    params.append('order_by', filters.sort);
    params.append('sort', filters.order || 'desc');
  }
  
  params.append('sfw', 'true');
  
  return params.toString();
}

/**
 * Fetch paginated list of anime with filters
 */
export async function fetchAnimeList(
  filters: Partial<Filters> = {},
  page: number = 1
): Promise<JikanPaginatedResponse<AnimeListItem>> {
  try {
    const queryString = buildQueryString(filters, page);
    const url = `${JIKAN_BASE_URL}/anime?${queryString}`;
    
    const response = await fetchWithRetry(url);
    const data: JikanPaginatedResponse<AnimeListItem> = await response.json();
    
    return data;
  } catch (error) {
    if (error instanceof JikanAPIError) {
      throw error;
    }
    throw new JikanAPIError('Failed to fetch anime list');
  }
}

/**
 * Fetch detailed information about a specific anime
 */
export async function fetchAnimeDetails(id: number): Promise<Anime> {
  try {
    const url = `${JIKAN_BASE_URL}/anime/${id}/full`;
    
    const response = await fetchWithRetry(url);
    const result: JikanResponse<Anime> = await response.json();
    
    return result.data;
  } catch (error) {
    if (error instanceof JikanAPIError) {
      throw error;
    }
    throw new JikanAPIError('Failed to fetch anime details');
  }
}

/**
 * Fetch characters for a specific anime
 */
export async function fetchAnimeCharacters(id: number): Promise<Character[]> {
  try {
    const url = `${JIKAN_BASE_URL}/anime/${id}/characters`;
    
    const response = await fetchWithRetry(url);
    const result: JikanResponse<Character[]> = await response.json();
    
    return result.data;
  } catch (error) {
    if (error instanceof JikanAPIError) {
      throw error;
    }
    throw new JikanAPIError('Failed to fetch anime characters');
  }
}

/**
 * Fetch recommendations for a specific anime
 */
export async function fetchAnimeRecommendations(
  id: number
): Promise<AnimeRecommendation[]> {
  try {
    const url = `${JIKAN_BASE_URL}/anime/${id}/recommendations`;
    
    const response = await fetchWithRetry(url);
    const result: JikanResponse<AnimeRecommendation[]> = await response.json();
    
    return result.data;
  } catch (error) {
    if (error instanceof JikanAPIError) {
      throw error;
    }
    throw new JikanAPIError('Failed to fetch anime recommendations');
  }
}

/**
 * Fetch all available genres
 */
export async function fetchGenres(): Promise<Array<{ mal_id: number; name: string; url: string; count: number }>> {
  try {
    const url = `${JIKAN_BASE_URL}/genres/anime`;
    
    const response = await fetchWithRetry(url);
    const result: JikanResponse<Array<{ mal_id: number; name: string; url: string; count: number }>> = await response.json();
    
    return result.data;
  } catch (error) {
    if (error instanceof JikanAPIError) {
      throw error;
    }
    throw new JikanAPIError('Failed to fetch genres');
  }
}
