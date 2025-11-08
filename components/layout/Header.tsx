/**
 * Header Component
 * App header with logo and navigation
 */

import Link from 'next/link';
import { Film } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center space-x-2 font-bold text-xl">
          <Film className="h-6 w-6" />
          <span>AnimeSearch</span>
        </Link>
        
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            href="/"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Browse
          </Link>
        </nav>
      </div>
    </header>
  );
}
