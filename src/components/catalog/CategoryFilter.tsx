"use client";

interface Category {
  id: string;
  name: string;
}

interface CategoryFilterProps {
  selectedCategory: string;
  onChange: (id: string) => void;
}

const categories: Category[] = [
  { id: "all", name: "All Hardware" },
  { id: "keyboards", name: "Keyboards" },
  { id: "audio", name: "Audio" },
  { id: "desk-gear", name: "Desk Gear" },
];

export function CategoryFilter({
  selectedCategory,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="w-full overflow-x-auto select-none no-scrollbar py-2">
      <div className="flex gap-2 min-w-max px-1">
        {categories.map((category) => {
          const isActive = selectedCategory === category.id;

          return (
            <button
              key={category.id}
              onClick={() => onChange(category.id)}
              className={`inline-flex h-9 items-center justify-center rounded-full px-4 text-xs font-semibold border transition-all cursor-pointer ${isActive
                  ? "bg-[var(--color-ink)] border-[var(--color-ink)] text-[var(--color-paper)] shadow-xs"
                  : "bg-white border-[var(--color-line)] text-[var(--color-ink-muted)] hover:border-neutral-300 hover:text-[var(--color-ink)]"
                }`}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
