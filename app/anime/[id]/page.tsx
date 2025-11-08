/**
 * Anime Details Page
 * Displays full information about a specific anime
 */

import { Metadata } from 'next';
import {
  fetchAnimeDetails,
  fetchAnimeCharacters,
  fetchAnimeRecommendations,
} from '@/lib/api/jikan';
import { AnimeDetails } from '@/components/anime/AnimeDetails';
import { ErrorMessage } from '@/components/shared/ErrorMessage';

interface AnimePageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: AnimePageProps): Promise<Metadata> {
  try {
    const { id } = await params;
    const anime = await fetchAnimeDetails(parseInt(id));
    const title = anime.title_english || anime.title;
    
    return {
      title: `${title} - AnimeSearch`,
      description: anime.synopsis || `Watch and learn more about ${title}`,
      openGraph: {
        title,
        description: anime.synopsis || undefined,
        images: [
          {
            url: anime.images.jpg.large_image_url,
            width: 225,
            height: 350,
            alt: title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description: anime.synopsis || undefined,
        images: [anime.images.jpg.large_image_url],
      },
    };
  } catch {
    return {
      title: 'Anime Details - AnimeSearch',
      description: 'View anime details',
    };
  }
}

export default async function AnimePage({ params }: AnimePageProps) {
  try {
    const { id } = await params;
    const animeId = parseInt(id);

    // Fetch all data in parallel
    const [anime, characters, recommendations] = await Promise.allSettled([
      fetchAnimeDetails(animeId),
      fetchAnimeCharacters(animeId),
      fetchAnimeRecommendations(animeId),
    ]);

    // Handle errors
    if (anime.status === 'rejected') {
      throw new Error(anime.reason?.message || 'Failed to fetch anime details');
    }

    return (
      <AnimeDetails
        anime={anime.value}
        characters={characters.status === 'fulfilled' ? characters.value : []}
        recommendations={recommendations.status === 'fulfilled' ? recommendations.value : []}
      />
    );
  } catch {
    return (
      <ErrorMessage
        error="Failed to load anime details"
        onRetry={() => window.location.reload()}
      />
    );
  }
}