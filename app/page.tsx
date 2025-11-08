/**
 * Main Page - Anime List with Filters
 */

'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { fetchAnimeList } from '@/lib/redux/slices/animeSlice';
import { setCurrentPage } from '@/lib/redux/slices/paginationSlice';
import { AnimeFilters } from '@/components/anime/AnimeFilters';
import { AnimeGrid } from '@/components/anime/AnimeGrid';
import { Pagination } from '@/components/shared/Pagination';

export default function HomePage() {
  const dispatch = useAppDispatch();
  
  const { items: animeList, loading, error } = useAppSelector((state) => state.anime.list);
  const filters = useAppSelector((state) => state.filters);
  const { currentPage, totalPages, hasNextPage } = useAppSelector((state) => state.pagination);

  // Fetch initial anime list
  useEffect(() => {
    dispatch(fetchAnimeList({ filters, page: currentPage }));
  }, [dispatch, filters, currentPage]);

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
    dispatch(fetchAnimeList({ filters, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    dispatch(fetchAnimeList({ filters, page: currentPage }));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Browse Anime</h1>
        <p className="text-muted-foreground">
          Discover and explore anime with advanced filters
        </p>
      </div>

      <AnimeFilters />

      <AnimeGrid
        animeList={animeList}
        loading={loading}
        error={error}
        onRetry={handleRetry}
      />

      {!loading && !error && animeList.length > 0 && (
        <div className="flex justify-center pt-8">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            hasNextPage={hasNextPage}
          />
        </div>
      )}
    </div>
  );
}

