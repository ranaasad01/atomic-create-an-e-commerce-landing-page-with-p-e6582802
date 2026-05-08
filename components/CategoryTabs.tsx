"use client";

interface CategoryTabsProps {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
}

export default function CategoryTabs({ categories, active, onChange }: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={
            "px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 " +
            (active === cat
              ? "bg-[#1a1a2e] text-white shadow-md"
              : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200")
          }
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
