# Project Initialization Prompt

Use this prompt with GitHub Copilot to set up the entire anime search app project structure.

---

## Initialization Prompt

Please set up a complete Next.js anime search application with the following requirements:

### 1. Install Dependencies
Install all required packages:
- Redux Toolkit (@reduxjs/toolkit, react-redux)
- shadcn/ui (configure with Tailwind CSS)
- TypeScript types (@types/react, @types/node)
- Any other necessary dependencies

### 2. Configure shadcn/ui
Initialize shadcn/ui and install these components:
- Button
- Card
- Select
- Input
- Checkbox
- Badge
- Skeleton
- Dialog
- Pagination

### 3. Setup Redux Store
Create the Redux store structure in `/lib/redux/`:
- `store.ts` - Configure Redux store with all slices
- `hooks.ts` - Create typed `useAppDispatch` and `useAppSelector` hooks
- `slices/filtersSlice.ts` - Manage filters (genre, type, status, rating, year, sort, search)
- `slices/paginationSlice.ts` - Manage pagination state (currentPage, totalPages, itemsPerPage)
- `slices/animeSlice.ts` - Manage anime list and details (items, loading, error)

### 4. Create API Integration
Set up Jikan API client in `/lib/api/`:
- `jikan.ts` - API client with functions:
  - `fetchAnimeList(filters, page)` - Get paginated anime list with filters
  - `fetchAnimeDetails(id)` - Get anime details by ID
  - `fetchAnimeCharacters(id)` - Get anime characters
  - `fetchAnimeRecommendations(id)` - Get related anime
- `types.ts` - TypeScript interfaces for all Jikan API responses
- Implement rate limiting (3 req/sec, 60 req/min)
- Add error handling and retry logic

### 5. Create TypeScript Types
Create `/types/anime.ts` with interfaces for:
- Anime (complete anime object)
- AnimeListItem (for grid tiles)
- Character
- Filters
- PaginationState
- Redux state shapes

### 6. Build Components

#### Layout Components (`/components/layout/`)
- `Header.tsx` - App header with logo and navigation
- `Footer.tsx` - App footer

#### Shared Components (`/components/shared/`)
- `ErrorMessage.tsx` - Display errors with retry button
- `SkeletonLoader.tsx` - Loading skeletons matching content shapes
- `Pagination.tsx` - Pagination controls

#### Anime Components (`/components/anime/`)
- `AnimeTile.tsx` - Single anime card (image, title, score, type) - clickable
- `AnimeGrid.tsx` - Grid layout for anime tiles with loading/error states
- `AnimeFilters.tsx` (Client Component) - All filters and search:
  - Genre multi-select
  - Type dropdown (TV/Movie/OVA/ONA/Special)
  - Status dropdown (Airing/Complete/Upcoming)
  - Rating dropdown (G/PG/PG-13/R/R+/Rx)
  - Year selector
  - Sort dropdown (Popularity/Score/Title/Latest/Airing date)
  - Search input
- `AnimeDetails.tsx` - Full anime details display with all information

### 7. Create Pages

#### Main Page (`/app/page.tsx`)
Server Component that:
- Fetches initial anime list
- Passes data to client components
- Includes AnimeFilters (Client Component)
- Includes AnimeGrid (with tiles)
- Includes Pagination
- Implements SEO metadata

#### Details Page (`/app/anime/[id]/page.tsx`)
Server Component that:
- Fetches anime details, characters, and recommendations
- Displays all anime information:
  - Titles (English, Japanese, Romaji)
  - High-quality cover image
  - Synopsis
  - Score/Rating with vote count
  - Episodes, Status, Air dates
  - Genres (as badges)
  - Studios
  - Embedded YouTube trailer
  - Characters list with images
  - Related anime section
  - Reviews/comments
- Implements dynamic SEO metadata with Open Graph tags
- Uses lazy loading for below-fold content

### 8. Update Layout
Update `/app/layout.tsx`:
- Wrap with Redux Provider
- Include Header and Footer
- Configure fonts and metadata
- Add error boundary

### 9. Styling
- Configure Tailwind with PC-first breakpoints
- Set up CSS variables for theme colors in `globals.css`
- Ensure all components use Tailwind utility classes
- Implement responsive design (desktop → tablet → mobile)

### 10. TypeScript Configuration
Ensure `tsconfig.json` has:
- Strict mode enabled
- Path aliases configured (`@/*` → `./`)
- Proper compiler options for Next.js

### 11. Performance & SEO
Implement:
- Next.js Image component for all images
- Lazy loading with `loading="lazy"`
- ISR (Incremental Static Regeneration) where appropriate
- Dynamic metadata generation for all pages
- Structured data (JSON-LD) for anime details
- Proper error boundaries

### 12. Error Handling
Implement comprehensive error handling:
- Try-catch blocks for all API calls
- User-friendly error messages
- Retry functionality
- Loading skeletons during fetch
- Error states in Redux

## Implementation Notes
- Use Server Components by default, Client Components only when needed
- Follow the folder structure defined in copilot-instructions.md
- Add JSDoc comments to all functions
- Use TypeScript strict mode (no `any` types)
- Implement proper loading and error states everywhere
- Follow Next.js 14+ App Router best practices
- Cache API responses appropriately
- Handle Jikan API rate limits with queuing/throttling

## Verification Checklist
After implementation, verify:
- [ ] All dependencies installed
- [ ] Redux store configured and working
- [ ] API client can fetch data from Jikan
- [ ] Main page displays anime grid with filters
- [ ] Filters update Redux state and refetch data
- [ ] Pagination works correctly
- [ ] Clicking anime tile navigates to details page
- [ ] Details page shows all anime information
- [ ] Loading skeletons display during data fetch
- [ ] Error states show appropriate messages
- [ ] Images load with Next.js Image optimization
- [ ] TypeScript has no errors (strict mode)
- [ ] SEO metadata is properly configured
- [ ] Responsive design works on all screen sizes

---

**Start by asking which part you'd like me to implement first, or implement everything in order.**
