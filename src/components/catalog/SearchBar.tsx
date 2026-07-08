"use client";

import { Search, X } from "lucide-react";

interface SearchBarProps {
  query: string;
  onChange: (q: string) => void;
}

export function SearchBar({ query, onChange }: SearchBarProps) {
  return (
    <div className="w-full relative select-none">
      <div className="flex items-center bg-white border border-[var(--color-line)] focus-within:border-[var(--color-ink)] transition-all px-4 rounded-full h-11 shadow-xs">
        <Search className="w-4 h-4 text-neutral-400 mr-2.5 shrink-0" />

        <input
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search products by title, feature tags, or category..."
          className="flex-grow bg-transparent text-xs text-[var(--color-ink)] placeholder-neutral-400 outline-none h-full font-sans tracking-wide"
        />

        {query && (
          <button
            onClick={() => onChange("")}
            className="p-1 hover:text-[var(--color-ink)] text-neutral-400 transition-colors cursor-pointer"
            aria-label="Clear Search Input"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
