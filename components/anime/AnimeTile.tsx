/**
 * AnimeTile Component
 * Single anime card for grid display
 */

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import type { AnimeListItem } from '@/types/anime';

interface AnimeTileProps {
  anime: AnimeListItem;
}

export function AnimeTile({ anime }: AnimeTileProps) {
  const imageUrl = anime.images.webp.large_image_url || anime.images.jpg.large_image_url;
  const title = anime.title_english || anime.title;

  return (
    <Link href={`/anime/${anime.mal_id}`} className="group">
      <Card className="overflow-hidden transition-all hover:shadow-lg hover:scale-105">
        <div className="relative aspect-2/3 overflow-hidden bg-muted">
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
            className="object-cover transition-transform group-hover:scale-110"
            loading="lazy"
          />
          {anime.score && (
            <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/70 text-white px-2 py-1 rounded-md text-sm">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{anime.score.toFixed(1)}</span>
            </div>
          )}
        </div>
        
        <CardContent className="p-3 space-y-2">
          <h3 className="font-semibold text-sm line-clamp-2 min-h-10" title={title}>
            {title}
          </h3>
          
          <div className="flex flex-wrap gap-1 items-center text-xs text-muted-foreground">
            {anime.type && <Badge variant="secondary" className="text-xs">{anime.type}</Badge>}
            {anime.episodes && (
              <span>{anime.episodes} {anime.episodes === 1 ? 'ep' : 'eps'}</span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
