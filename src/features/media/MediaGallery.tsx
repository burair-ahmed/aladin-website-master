"use client";

import { useMemo, useState } from "react";
import { MEDIA_CATEGORIES, type MediaItem } from "@/data/media-items";
import { MediaCard } from "./MediaCard";
import styles from "./media.module.css";

const PAGE_SIZE = 6;
const ALL_CATEGORIES = "All moments";
const ALL_LOCATIONS = "All locations";
const ALL_YEARS = "All years";

function locationLabel(item: MediaItem) {
  return item.branch || item.city || item.country;
}

export function MediaGallery({ items }: { items: readonly MediaItem[] }) {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [location, setLocation] = useState(ALL_LOCATIONS);
  const [year, setYear] = useState(ALL_YEARS);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    return counts;
  }, [items]);
  const availableCategories = useMemo(
    () => MEDIA_CATEGORIES.filter((option) => (categoryCounts.get(option) ?? 0) > 0),
    [categoryCounts],
  );
  const locations = useMemo(() => [...new Set(items.map(locationLabel).filter(Boolean))].toSorted(), [items]);
  const years = useMemo(() => [...new Set(items.flatMap((item) => item.eventDate ? [item.eventDate.slice(0, 4)] : []))].toSorted((a, b) => b.localeCompare(a)), [items]);
  const filtered = useMemo(() => items.filter((item) =>
    (category === ALL_CATEGORIES || item.category === category)
    && (location === ALL_LOCATIONS || locationLabel(item) === location)
    && (year === ALL_YEARS || item.eventDate?.startsWith(year))), [category, items, location, year]);
  const filtersActive = category !== ALL_CATEGORIES || location !== ALL_LOCATIONS || year !== ALL_YEARS;

  const resetVisibleCount = () => setVisibleCount(PAGE_SIZE);
  const clearFilters = () => {
    setCategory(ALL_CATEGORIES);
    setLocation(ALL_LOCATIONS);
    setYear(ALL_YEARS);
    resetVisibleCount();
  };

  return (
    <div className={styles.gallery} data-media-gallery>
      <div className={styles.filters} aria-label="Filter Media & Moments">
        <div className={styles.filterHeader}>
          <div>
            <span className={styles.filterEyebrow}>Browse the archive</span>
            <strong>Filter moments</strong>
          </div>
          {filtersActive && <button className={styles.clearFilters} type="button" onClick={clearFilters}>Clear Filters</button>}
        </div>
        <div className={styles.categoryFilters} role="group" aria-label="Filter by category">
          {[ALL_CATEGORIES, ...availableCategories].map((label) => (
            <button
              className={category === label ? styles.activeFilter : undefined}
              type="button"
              aria-pressed={category === label}
              onClick={() => { setCategory(label); resetVisibleCount(); }}
              key={label}
            >
              {label} <span>({label === ALL_CATEGORIES ? items.length : categoryCounts.get(label)})</span>
            </button>
          ))}
        </div>
        <div className={styles.selectFilters}>
          {locations.length > 0 && (
            <label>
              <span>Location</span>
              <select value={location} onChange={(event) => { setLocation(event.target.value); resetVisibleCount(); }}>
                <option>{ALL_LOCATIONS}</option>
                {locations.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
          )}
          {years.length > 0 && (
            <label>
              <span>Year</span>
              <select value={year} onChange={(event) => { setYear(event.target.value); resetVisibleCount(); }}>
                <option>{ALL_YEARS}</option>
                {years.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
          )}
        </div>
      </div>

      {filtered.length ? (
        <>
          <div className={styles.grid} aria-live="polite">
            {filtered.slice(0, visibleCount).map((item) => <MediaCard item={item} key={item.id} />)}
          </div>
          {visibleCount < filtered.length && (
            <div className={styles.loadMore}>
              <button className="button" type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                Load more moments
              </button>
            </div>
          )}
        </>
      ) : (
        <div className={styles.emptyState} aria-live="polite">
          <h3>No moments match these filters.</h3>
          <button className="button" type="button" onClick={clearFilters}>Clear Filters</button>
        </div>
      )}
    </div>
  );
}
