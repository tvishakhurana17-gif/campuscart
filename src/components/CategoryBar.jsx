import { SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

export default function CategoryBar({
  activeCategory,
  onSelectCategory,
  activeFilterCount,
  onToggleFilters,
}) {
  return (
    <div className="category-bar">
      <div className="category-scroll" role="tablist" aria-label="Item categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat.id}
            className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => onSelectCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="filters-trigger"
        onClick={onToggleFilters}
        aria-label="Open filters"
      >
        <SlidersHorizontal size={14} />
        <span>FILTERS</span>
        <span className="sidebar-pill">{activeFilterCount}</span>
      </button>
    </div>
  );
}
