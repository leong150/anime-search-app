/**
 * AnimeDetails Component
 * Full anime details display with all information
 */

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Calendar, Tv, Clock, Users } from 'lucide-react';
import type { Anime, Character, AnimeRecommendation } from '@/types/anime';

interface AnimeDetailsProps {
  anime: Anime;
  characters: Character[];
  recommendations: AnimeRecommendation[];
}

export function AnimeDetails({ anime, characters, recommendations }: AnimeDetailsProps) {
  const imageUrl = anime.images.webp.large_image_url || anime.images.jpg.large_image_url;
  const title = anime.title_english || anime.title;

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cover Image */}
        <div className="shrink-0">
          <Card className="overflow-hidden w-full lg:w-80">
            <div className="relative aspect-2/3">
              <Image
                src={imageUrl}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 320px"
                className="object-cover"
                priority
              />
            </div>
          </Card>
        </div>

        {/* Info Section */}
        <div className="flex-1 space-y-4">
          {/* Titles */}
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">{title}</h1>
            {anime.title_japanese && (
              <p className="text-lg text-muted-foreground">{anime.title_japanese}</p>
            )}
          </div>

          {/* Score and Stats */}
          <div className="flex flex-wrap gap-4 items-center">
            {anime.score && (
              <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-lg">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="text-2xl font-bold">{anime.score.toFixed(2)}</span>
                {anime.scored_by && (
                  <span className="text-sm text-muted-foreground">
                    ({anime.scored_by.toLocaleString()} users)
                  </span>
                )}
              </div>
            )}
            
            {anime.rank && (
              <Badge variant="secondary" className="text-base px-3 py-1">
                Rank #{anime.rank}
              </Badge>
            )}
            
            {anime.popularity && (
              <Badge variant="outline" className="text-base px-3 py-1">
                Popularity #{anime.popularity}
              </Badge>
            )}
          </div>

          {/* Genres */}
          {anime.genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {anime.genres.map((genre) => (
                <Badge key={genre.mal_id} variant="default">
                  {genre.name}
                </Badge>
              ))}
            </div>
          )}

          {/* Synopsis */}
          {anime.synopsis && (
            <div className="space-y-2">
              <h2 className="text-xl font-semibold">Synopsis</h2>
              <p className="text-muted-foreground leading-relaxed">{anime.synopsis}</p>
            </div>
          )}

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <InfoItem icon={<Tv />} label="Type" value={anime.type || 'Unknown'} />
            <InfoItem
              icon={<Calendar />}
              label="Episodes"
              value={anime.episodes ? `${anime.episodes} episodes` : 'Unknown'}
            />
            <InfoItem icon={<Clock />} label="Status" value={anime.status} />
            <InfoItem icon={<Calendar />} label="Aired" value={anime.aired.string} />
            {anime.duration && <InfoItem icon={<Clock />} label="Duration" value={anime.duration} />}
            {anime.rating && <InfoItem icon={<Users />} label="Rating" value={anime.rating} />}
          </div>

          {/* Studios */}
          {anime.studios.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold">Studios</h3>
              <div className="flex flex-wrap gap-2">
                {anime.studios.map((studio) => (
                  <Badge key={studio.mal_id} variant="secondary">
                    {studio.name}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Trailer */}
      {anime.trailer?.embed_url && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Trailer</h2>
          <div className="aspect-video w-full max-w-4xl">
            <iframe
              src={anime.trailer.embed_url}
              title={`${title} Trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full rounded-lg"
            />
          </div>
        </div>
      )}

      {/* Characters */}
      {characters.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Characters</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {characters.slice(0, 12).map((char) => (
              <Card key={char.character.mal_id} className="overflow-hidden group">
                <div className="relative aspect-2/3">
                  <Image
                    src={
                      char.character.images.webp.image_url ||
                      char.character.images.jpg.image_url
                    }
                    alt={char.character.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
                    className="object-cover transition-transform group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-2">
                  <p className="text-xs font-semibold line-clamp-2" title={char.character.name}>
                    {char.character.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{char.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Recommendations</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {recommendations.slice(0, 6).map((rec) => (
              <a
                key={rec.entry.mal_id}
                href={`/anime/${rec.entry.mal_id}`}
                className="group"
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative aspect-2/3">
                    <Image
                      src={
                        rec.entry.images.webp.large_image_url ||
                        rec.entry.images.jpg.large_image_url
                      }
                      alt={rec.entry.title}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
                      className="object-cover transition-transform group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <CardContent className="p-2">
                    <p className="text-xs font-semibold line-clamp-2" title={rec.entry.title}>
                      {rec.entry.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{rec.votes} recommendations</p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Background */}
      {anime.background && (
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Background</h2>
          <p className="text-muted-foreground leading-relaxed">{anime.background}</p>
        </div>
      )}
    </div>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-muted-foreground mt-0.5">{icon}</div>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}
