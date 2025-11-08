/**
 * AnimeFilters Component (Client Component)
 * All filters and search functionality
 */

'use client';

import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { Search, X, Filter } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import {
  setSearch,
  setType,
  setStatus,
  setRating,
  setYearFrom,
  setYearTo,
  setSort,
  setOrder,
  toggleGenre,
  resetFilters,
} from '@/lib/redux/slices/filtersSlice';
import { setCurrentPage } from '@/lib/redux/slices/paginationSlice';
import { fetchAnimeList } from '@/lib/redux/slices/animeSlice';
import type { AnimeType, AnimeStatus, AnimeRating, SortOption } from '@/types/anime';

// Popular genres from MyAnimeList
const GENRES = [
  { id: 1, name: 'Action' },
  { id: 2, name: 'Adventure' },
  { id: 4, name: 'Comedy' },
  { id: 8, name: 'Drama' },
  { id: 10, name: 'Fantasy' },
  { id: 14, name: 'Horror' },
  { id: 22, name: 'Romance' },
  { id: 24, name: 'Sci-Fi' },
  { id: 27, name: 'Shounen' },
  { id: 25, name: 'Shoujo' },
  { id: 36, name: 'Slice of Life' },
  { id: 30, name: 'Sports' },
  { id: 37, name: 'Supernatural' },
  { id: 41, name: 'Thriller' },
];

const TYPES: { value: AnimeType; label: string }[] = [
  { value: 'tv', label: 'TV' },
  { value: 'movie', label: 'Movie' },
  { value: 'ova', label: 'OVA' },
  { value: 'special', label: 'Special' },
  { value: 'ona', label: 'ONA' },
  { value: 'music', label: 'Music' },
];

const STATUSES: { value: AnimeStatus; label: string }[] = [
  { value: 'airing', label: 'Airing' },
  { value: 'complete', label: 'Completed' },
  { value: 'upcoming', label: 'Upcoming' },
];

const RATINGS: { value: AnimeRating; label: string }[] = [
  { value: 'g', label: 'G - All Ages' },
  { value: 'pg', label: 'PG - Children' },
  { value: 'pg13', label: 'PG-13 - Teens 13+' },
  { value: 'r17', label: 'R - 17+' },
  { value: 'r', label: 'R+ - Mild Nudity' },
  { value: 'rx', label: 'Rx - Hentai' },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'score', label: 'Score' },
  { value: 'title', label: 'Title' },
  { value: 'start_date', label: 'Start Date' },
  { value: 'end_date', label: 'End Date' },
];

export function AnimeFilters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const currentPage = useAppSelector((state) => state.pagination.currentPage);
  
  const [searchInput, setSearchInput] = useState(filters.search);
  const [showGenres, setShowGenres] = useState(false);
  
  // Current year for year selector
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  const handleApplyFilters = () => {
    dispatch(fetchAnimeList({ filters, page: currentPage }));
  };

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== filters.search) {
        dispatch(setSearch(searchInput));
        dispatch(setCurrentPage(1));
        // Trigger fetch after filter update
        setTimeout(() => {
          dispatch(fetchAnimeList({ 
            filters: { ...filters, search: searchInput }, 
            page: 1 
          }));
        }, 0);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput, filters, dispatch]);

  const handleResetFilters = () => {
    dispatch(resetFilters());
    setSearchInput('');
    dispatch(setCurrentPage(1));
    dispatch(fetchAnimeList({ filters: {}, page: 1 }));
  };

  const handleGenreToggle = (genreId: number) => {
    dispatch(toggleGenre(genreId));
  };

  const handleTypeChange = (value: string) => {
    dispatch(setType(value === 'all' ? null : (value as AnimeType)));
    dispatch(setCurrentPage(1));
    handleApplyFilters();
  };

  const handleStatusChange = (value: string) => {
    dispatch(setStatus(value === 'all' ? null : (value as AnimeStatus)));
    dispatch(setCurrentPage(1));
    handleApplyFilters();
  };

  const handleRatingChange = (value: string) => {
    dispatch(setRating(value === 'all' ? null : (value as AnimeRating)));
    dispatch(setCurrentPage(1));
    handleApplyFilters();
  };

  const handleYearFromChange = (value: string) => {
    dispatch(setYearFrom(value === 'all' ? null : parseInt(value)));
    dispatch(setCurrentPage(1));
    handleApplyFilters();
  };

  const handleYearToChange = (value: string) => {
    dispatch(setYearTo(value === 'all' ? null : parseInt(value)));
    dispatch(setCurrentPage(1));
    handleApplyFilters();
  };

  const handleSortChange = (value: string) => {
    dispatch(setSort(value as SortOption));
    dispatch(setCurrentPage(1));
    handleApplyFilters();
  };

  const handleOrderChange = (value: string) => {
    dispatch(setOrder(value as 'asc' | 'desc'));
    dispatch(setCurrentPage(1));
    handleApplyFilters();
  };

  const hasActiveFilters =
    filters.genres.length > 0 ||
    filters.type ||
    filters.status ||
    filters.rating ||
    filters.yearFrom ||
    filters.yearTo ||
    filters.search;

  return (
    <Card className="mb-6">
      <CardContent className="p-4 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search anime by title..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="pl-10 pr-10"
          />
          {searchInput && (
            <button
              onClick={() => setSearchInput('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* Type Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Type</label>
            <Select value={filters.type || 'all'} onValueChange={handleTypeChange}>
              <SelectTrigger>
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Status Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Status</label>
            <Select value={filters.status || 'all'} onValueChange={handleStatusChange}>
              <SelectTrigger>
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {STATUSES.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Rating Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Rating</label>
            <Select value={filters.rating || 'all'} onValueChange={handleRatingChange}>
              <SelectTrigger>
                <SelectValue placeholder="All Ratings" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ratings</SelectItem>
                {RATINGS.map((rating) => (
                  <SelectItem key={rating.value} value={rating.value}>
                    {rating.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Sort Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Sort By</label>
            <div className="flex gap-2">
              <Select value={filters.sort} onValueChange={handleSortChange}>
                <SelectTrigger className="flex-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filters.order} onValueChange={handleOrderChange}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="desc">Desc</SelectItem>
                  <SelectItem value="asc">Asc</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Year From */}
          <div className="space-y-2">
            <label className="text-sm font-medium">From Year</label>
            <Select
              value={filters.yearFrom?.toString() || 'all'}
              onValueChange={handleYearFromChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Year</SelectItem>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Year To */}
          <div className="space-y-2">
            <label className="text-sm font-medium">To Year</label>
            <Select
              value={filters.yearTo?.toString() || 'all'}
              onValueChange={handleYearToChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Year</SelectItem>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Genre Filter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Genres</label>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowGenres(!showGenres)}
              className="text-xs"
            >
              <Filter className="h-3 w-3 mr-1" />
              {showGenres ? 'Hide' : 'Show'} Genres
            </Button>
          </div>

          {showGenres && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 p-4 bg-muted rounded-md">
              {GENRES.map((genre) => (
                <div key={genre.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`genre-${genre.id}`}
                    checked={filters.genres.includes(genre.id)}
                    onCheckedChange={() => handleGenreToggle(genre.id)}
                  />
                  <label
                    htmlFor={`genre-${genre.id}`}
                    className="text-sm font-medium leading-none cursor-pointer"
                  >
                    {genre.name}
                  </label>
                </div>
              ))}
            </div>
          )}

          {filters.genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {filters.genres.map((genreId) => {
                const genre = GENRES.find((g) => g.id === genreId);
                if (!genre) return null;
                return (
                  <Badge
                    key={genreId}
                    variant="secondary"
                    className="cursor-pointer"
                    onClick={() => handleGenreToggle(genreId)}
                  >
                    {genre.name}
                    <X className="h-3 w-3 ml-1" />
                  </Badge>
                );
              })}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {hasActiveFilters && (
          <div className="flex gap-2">
            <Button onClick={handleApplyFilters} size="sm">
              Apply Filters
            </Button>
            <Button onClick={handleResetFilters} variant="outline" size="sm">
              Reset All
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
