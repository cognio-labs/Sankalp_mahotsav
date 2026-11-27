"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Expand, Sparkles, X } from "lucide-react";
import type { ResolvedGalleryItem } from "@/lib/gallery";

const CATEGORIES = [
  "All",
  "Bhajan Clubbing",
  "Spiritual Discourses",
  "Cultural & Seva",
] as const;

function SacredArtworkFallback({
  item,
}: {
  item: ResolvedGalleryItem;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#5E1216] via-[#7A1B1F] to-[#430A0D] p-5 text-[#FDF8EF] sm:p-6">
      {/* Decorative concentric mandala */}
      <svg
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 text-[#F2C97D]/15"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="38" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M100 18L112 88L182 100L112 112L100 182L88 112L18 100L88 88L100 18Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-full border border-[#F2C97D]/40 bg-[#FDF8EF]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2C97D]">
          {item.category}
        </span>
        <Sparkles className="h-4 w-4 text-[#F2C97D]" aria-hidden="true" />
      </div>

      <div className="relative z-10">
        <h3 className="font-display text-xl font-bold leading-snug text-[#FDF8EF] sm:text-2xl">
          {item.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#F6ECDA]/90">
          {item.caption}
        </p>
      </div>
    </div>
  );
}

const PAGE_SIZE = 2;

export function GallerySection({ items }: { items: ResolvedGalleryItem[] }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [lightboxItem, setLightboxItem] = useState<ResolvedGalleryItem | null>(
    null
  );

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);
  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  return (
    <div>
      {/* Filter tabs */}
      <div
        className="mt-7 flex flex-wrap items-center justify-center gap-2"
        role="tablist"
        aria-label="Filter previous event glimpses"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(category);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                active
                  ? "bg-[#5E1216] text-[#FDF8EF] shadow-sm"
                  : "border border-[#E8D8BC] bg-[#FFFCF6] text-[#4A362A] hover:border-[#D49635] hover:text-[#5E1216]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Responsive gallery grid */}
      <div className="mx-auto mt-7 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="group relative overflow-hidden rounded-3xl border border-[#E8D8BC] bg-[#FFFCF6] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              {item.resolvedSrc ? (
                <>
                  <Image
                    src={item.resolvedSrc}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 496px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#261812]/85 via-[#261812]/20 to-transparent" />
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#261812]/65 text-[#FDF8EF] backdrop-blur-sm transition-colors hover:bg-[#5E1216]"
                    aria-label={`View ${item.title} larger`}
                  >
                    <Expand className="h-4 w-4" />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#FDF8EF]">
                    <span className="inline-block rounded-full bg-[#D49635] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#261812]">
                      {item.category}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold leading-tight sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#F6ECDA]/90 sm:text-sm">
                      {item.caption}
                    </p>
                  </div>
                </>
              ) : (
                <SacredArtworkFallback item={item} />
              )}
            </div>
          </article>
        ))}
      </div>

      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
            className="inline-flex items-center gap-2 rounded-full border border-[#D49635] bg-[#FFFCF6] px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#5E1216] shadow-sm transition-all hover:bg-[#5E1216] hover:text-[#FDF8EF]"
          >
            Load More
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Lightbox Modal for uploaded photos */}
      {lightboxItem && lightboxItem.resolvedSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0E0A]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-[#D49635]/40 bg-[#261812] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#261812]/80 text-[#FDF8EF] hover:bg-[#5E1216]"
              aria-label="Close preview"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[4/3] w-full bg-[#1A0E0A]">
              <Image
                src={lightboxItem.resolvedSrc}
                alt={lightboxItem.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>
            <div className="border-t border-[#D49635]/20 bg-[#261812] p-5 text-[#FDF8EF]">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F2C97D]">
                {lightboxItem.category}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold">
                {lightboxItem.title}
              </h3>
              <p className="mt-1 text-sm text-[#E8D8BC]">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
