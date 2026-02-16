"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const sortOptions = [
  { label: "인기순", value: "popular" },
  { label: "가격높은순", value: "price-desc" },
  { label: "가격낮은순", value: "price-asc" },
  { label: "최신거래순", value: "recent" },
];

export function SearchFilter() {
  const [query, setQuery] = useState("");
  const [activeSort, setActiveSort] = useState("popular");

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
        <Input
          type="text"
          placeholder="단지명 또는 동 이름으로 검색..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-11 rounded-xl border-gray-200 bg-white pl-10 text-[14px] shadow-sm transition-all placeholder:text-gray-400 focus-visible:border-blue-300 focus-visible:ring-blue-200/50"
        />
      </div>

      {/* Sort Pills */}
      <div className="flex flex-wrap gap-2">
        {sortOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => setActiveSort(option.value)}
            className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all ${
              activeSort === option.value
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
