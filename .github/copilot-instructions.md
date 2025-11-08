# Anime Search App - GitHub Copilot Instructions

## Project Overview
This is a Next.js anime search application that displays a paginated list of anime with advanced filtering capabilities. Users can browse anime tiles on the main page and click through to detailed information pages.

## Tech Stack
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: Redux Toolkit
- **API**: Jikan API (MyAnimeList unofficial API)
- **Design Approach**: PC-first responsive design

## Architecture Guidelines

### Component Strategy
- Use **Server Components** by default for:
  - Initial data fetching
  - SEO-critical pages
  - Static content
- Use **Client Components** (`'use client'`) for:
  - Interactive filters and search
  - Redux state interactions
  - User input handling
  - Animations and transitions

### Routing Structure
```
/                           - Main anime list page with filters
/anime/[id]                 - Anime details page
/anime/[id]/characters      - Optional: Characters subpage
```

## Features & Requirements

### Main Page (/)
- **Grid Layout**: Display anime tiles in a responsive grid
- **Pagination**: Implement page-based navigation
- **Filters**:
  - Genre (multi-select)
  - Type (TV/Movie/OVA/ONA/Special)
  - Status (Airing/Complete/Upcoming)
  - Rating (G/PG/PG-13/R/R+/Rx)
  - Year (range or dropdown)
- **Sorting Options**:
  - Popularity
  - Score/Rating
  - Title (A-Z)
  - Latest releases
  - Airing date
- **Search**: Text search by anime title
- **Tile Content**: Show thumbnail, title, score, and type

### Details Page (/anime/[id])
Display comprehensive anime information:
- Title (English, Japanese, Romaji)
- Cover image/poster (high quality)
- Synopsis/description
- Score/Rating with vote count
- Episodes count
- Status (Airing/Completed/Upcoming)
- Air dates (start/end)
- Genres (as tags/chips)
- Studios
- Trailer video (embedded YouTube)
- Characters list (with images)
- Related anime (recommendations/sequels/prequels)
- Reviews/comments section

## Code Standards

### TypeScript
- Use strict TypeScript with proper type definitions
- Create interface definitions for:
  - Jikan API responses
  - Redux state shapes
  - Component props
  - Utility function parameters
- Avoid `any` types; use `unknown` when type is truly dynamic
- Use type guards for API response validation

### API Integration
- Use Jikan API v4: `https://api.jikan.moe/v4`
- Key endpoints:
  - `GET /anime` - List anime with filters
  - `GET /anime/{id}` - Anime details
  - `GET /anime/{id}/characters` - Characters
  - `GET /anime/{id}/recommendations` - Related anime
- Implement rate limiting handling (Jikan has rate limits)
- Cache responses when appropriate
- Handle API errors gracefully

### Redux Setup
- Use Redux Toolkit with modern patterns:
  - `createSlice` for reducers
  - `createAsyncThunk` for async actions
  - RTK Query for API calls (optional but recommended)
- State structure:
  ```typescript
  {
    filters: { genre, type, status, rating, year, sort, search },
    pagination: { currentPage, totalPages, itemsPerPage },
    animeList: { items, loading, error },
    animeDetails: { data, loading, error }
  }
  ```
- Keep Redux for global state; use local state for UI-only concerns

### Styling with Tailwind & shadcn/ui
- Use shadcn/ui components:
  - Button, Card, Select, Input, Checkbox, Badge
  - Skeleton for loading states
  - Dialog/Sheet for modals
  - Pagination component
- Follow PC-first responsive design:
  - Start with desktop layouts
  - Use responsive breakpoints: `lg:`, `md:`, `sm:`
  - Ensure mobile usability with appropriate breakpoints
- Use Tailwind's utility classes consistently
- Create custom components in `/components` folder
- Use CSS variables for theme colors

### Error Handling Patterns
1. **API Errors**:
   - Use try-catch blocks with async/await
   - Display user-friendly error messages
   - Implement retry logic for transient failures
   - Show error boundaries for component-level errors

2. **Error UI Components**:
   - Create `<ErrorMessage>` component for inline errors
   - Use toast notifications for non-critical errors
   - Implement error pages for critical failures (404, 500)

3. **Loading & Error States**:
   ```typescript
   // Example pattern
   if (loading) return <SkeletonLoader />;
   if (error) return <ErrorMessage error={error} onRetry={refetch} />;
   return <Content data={data} />;
   ```

### Performance Optimization
- **Image Optimization**:
  - Use Next.js `<Image>` component
  - Implement lazy loading with `loading="lazy"`
  - Use appropriate image formats (WebP)
  - Set proper width/height to prevent layout shift

- **Code Splitting**:
  - Use dynamic imports for heavy components
  - Lazy load details page sections below the fold
  - Split vendor bundles appropriately

- **Data Fetching**:
  - Implement ISR (Incremental Static Regeneration) where appropriate
  - Use Server Components for initial data
  - Cache API responses
  - Prefetch next page data on pagination

### SEO Optimization
- Generate dynamic metadata for each page:
  ```typescript
  export async function generateMetadata({ params }): Promise<Metadata> {
    // Fetch anime data and return structured metadata
  }
  ```
- Include:
  - Title with anime name
  - Description from synopsis
  - Open Graph tags
  - Twitter Card tags
  - Canonical URLs
  - Structured data (JSON-LD for anime)

### Loading States
- Use shadcn Skeleton components for loading states
- Match skeleton shapes to actual content
- Implement skeletons for:
  - Anime tile grid
  - Details page sections
  - Character lists
  - Filter dropdowns (if async)

### Folder Structure
```
app/
  ├── (routes)/
  │   ├── page.tsx                 # Main list page
  │   ├── anime/
  │   │   └── [id]/
  │   │       └── page.tsx         # Details page
  ├── layout.tsx
  └── globals.css

components/
  ├── anime/
  │   ├── AnimeTile.tsx
  │   ├── AnimeGrid.tsx
  │   ├── AnimeFilters.tsx
  │   └── AnimeDetails.tsx
  ├── ui/                          # shadcn components
  ├── layout/
  │   ├── Header.tsx
  │   └── Footer.tsx
  └── shared/
      ├── ErrorMessage.tsx
      ├── SkeletonLoader.tsx
      └── Pagination.tsx

lib/
  ├── api/
  │   ├── jikan.ts                 # API client
  │   └── types.ts                 # API type definitions
  ├── redux/
  │   ├── store.ts
  │   ├── slices/
  │   │   ├── filtersSlice.ts
  │   │   ├── animeSlice.ts
  │   │   └── paginationSlice.ts
  │   └── hooks.ts                 # Typed Redux hooks
  └── utils/
      ├── formatters.ts
      └── validators.ts

types/
  └── anime.ts                     # Shared TypeScript types
```

## Development Guidelines
1. **Component Naming**: Use PascalCase for components, camelCase for utilities
2. **File Organization**: One component per file, colocate related files
3. **Comments**: Add JSDoc comments for complex functions and components
4. **Imports**: Use absolute imports with `@/` prefix (configure in tsconfig.json)
5. **Testing**: Write unit tests for utilities, integration tests for critical flows
6. **Git Commits**: Use conventional commits (feat:, fix:, docs:, etc.)

## Best Practices
- Prefer composition over inheritance
- Keep components small and focused (single responsibility)
- Extract reusable logic into custom hooks
- Use React.memo() for expensive components
- Implement proper loading and error states for all async operations
- Follow Next.js 14+ best practices for App Router
- Use environment variables for configuration (API URLs, keys)
- Implement proper TypeScript types from the start (don't use `any`)

## Common Patterns

### Data Fetching in Server Component
```typescript
async function AnimePage() {
  const data = await fetch('https://api.jikan.moe/v4/anime', {
    next: { revalidate: 3600 } // ISR
  });
  return <AnimeGrid data={data} />;
}
```

### Client Component with Redux
```typescript
'use client';
import { useAppSelector, useAppDispatch } from '@/lib/redux/hooks';

export function Filters() {
  const filters = useAppSelector(state => state.filters);
  const dispatch = useAppDispatch();
  // Component logic
}
```

### Error Boundary Usage
```typescript
<ErrorBoundary fallback={<ErrorPage />}>
  <AnimeDetails id={id} />
</ErrorBoundary>
```

## API Rate Limiting
Jikan API has rate limits:
- 3 requests per second
- 60 requests per minute

Implement:
- Request queuing/throttling
- Exponential backoff on rate limit errors
- Cache frequently accessed data
- Use batch endpoints when available

## Notes for Copilot
- Always check if shadcn/ui component exists before creating custom ones
- Prioritize Server Components unless interactivity is needed
- Remember PC-first design approach
- Include proper TypeScript types for all Jikan API responses
- Implement comprehensive error handling for network requests
- Use Next.js Image component for all anime images
- Follow SEO best practices for all pages
