/**
 * AnimeGrid Component
 * Grid layout for anime tiles with loading/error states
 */

'use client';

import { AnimeTile } from './AnimeTile';
import { AnimeGridSkeleton } from '@/components/shared/SkeletonLoader';
import { ErrorMessage } from '@/components/shared/ErrorMessage';
import type { AnimeListItem } from '@/types/anime';

interface AnimeGridProps {
  animeList: AnimeListItem[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

export function AnimeGrid({ animeList, loading, error, onRetry }: AnimeGridProps) {
  if (loading) {
    return <AnimeGridSkeleton count={24} />;
  }

  if (error) {
    return <ErrorMessage error={error} onRetry={onRetry} />;
  }

  if (animeList.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-muted-foreground">No anime found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {animeList.map((anime) => (
        <AnimeTile key={anime.mal_id} anime={anime} />
      ))}
    </div>
  );
}
