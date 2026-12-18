import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import type { Category, Grade, Size } from '../types';

const CATEGORIES: ('All' | Category)[] = [
  'All',
  'Denim',
  'Jackets',
  'Tees',
  'Y2K',
  'Vintage Sportswear',
  'Accessories',
];

const SIZES: ('All' | Size)[] = ['All', 'XS', 'S', 'M', 'L', 'XL', 'OS'];
const GRADES: ('All' | Grade)[] = ['All', 'A', 'B', 'Worn-in'];

type PriceRange = 'all' | 'under-1500' | '1500-3000' | 'above-3000';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'era-oldest';

export function ShopPage() {
  const { products, wishlist } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [category, setCategory] = useState<'All' | Category>(() => {
    const param = searchParams.get('category');
    return CATEGORIES.includes(param as Category) ? (param as Category) : 'All';
  });
  const [size, setSize] = useState<'All' | Size>('All');
  const [grade, setGrade] = useState<'All' | Grade>('All');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [wishlistOnly, setWishlistOnly] = useState(() => searchParams.get('wishlist') === 'true');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam && CATEGORIES.includes(catParam as Category)) {
      setCategory(catParam as Category);
    }
    const wishParam = searchParams.get('wishlist');
    setWishlistOnly(wishParam === 'true');
  }, [searchParams]);

  const resetFilters = () => {
    setCategory('All');
    setSize('All');
    setGrade('All');
    setPriceRange('all');
    setWishlistOnly(false);
    setSortBy('featured');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (category !== 'All') {
      list = list.filter((p) => p.category === category);
    }
    if (size !== 'All') {
      list = list.filter((p) => p.size === size);
    }
    if (grade !== 'All') {
      list = list.filter((p) => p.grade === grade);
    }
    if (priceRange === 'under-1500') {
      list = list.filter((p) => p.price < 1500);
    } else if (priceRange === '1500-3000') {
      list = list.filter((p) => p.price >= 1500 && p.price <= 3000);
    } else if (priceRange === 'above-3000') {
      list = list.filter((p) => p.price > 3000);
    }
    if (wishlistOnly) {
      list = list.filter((p) => wishlist.includes(p.id));
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'era-oldest') {
      list.sort((a, b) => Number(a.era) - Number(b.era));
    } else {
      list.sort((a, b) => Number(b.isLatestDrop) - Number(a.isLatestDrop));
    }

    return list;
  }, [products, category, size, grade, priceRange, wishlistOnly, wishlist, sortBy]);

  const activeFilterCount =
    (category !== 'All' ? 1 : 0) +
    (size !== 'All' ? 1 : 0) +
    (grade !== 'All' ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (wishlistOnly ? 1 : 0);

  const FilterControls = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider mb-2.5">
          Category
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`font-mono text-xs uppercase px-2.5 py-1.5 border-2 border-ink transition-colors ${
                category === cat
                  ? 'bg-ink text-bone'
                  : 'bg-bone text-ink hover:bg-mustard'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider mb-2.5">
          Size
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={`font-mono text-xs uppercase min-w-[40px] px-2.5 py-1.5 border-2 border-ink transition-colors ${
                size === s
                  ? 'bg-mustard text-ink font-bold'
                  : 'bg-bone text-ink hover:bg-bone-dim'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Condition Grade */}
      <div>
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider mb-2.5">
          Condition Grade
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {GRADES.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGrade(g)}
              className={`font-mono text-xs uppercase px-2.5 py-1.5 border-2 border-ink transition-colors ${
                grade === g
                  ? 'bg-sage text-ink font-bold'
                  : 'bg-bone text-ink hover:bg-bone-dim'
              }`}
            >
              {g === 'All' ? 'All Grades' : `Grade ${g}`}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-mono text-xs font-bold uppercase tracking-wider mb-2.5">
          Price (₹)
        </h3>
        <div className="flex flex-col gap-1.5">
          {[
            { id: 'all', label: 'All Prices' },
            { id: 'under-1500', label: 'Under ₹1,500' },
            { id: '1500-3000', label: '₹1,500 – ₹3,000' },
            { id: 'above-3000', label: 'Above ₹3,000' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPriceRange(opt.id as PriceRange)}
              className={`font-mono text-xs uppercase text-left px-3 py-2 border-2 border-ink transition-colors ${
                priceRange === opt.id
                  ? 'bg-tomato text-ink font-bold'
                  : 'bg-bone text-ink hover:bg-bone-dim'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Wishlist toggle */}
      <div className="pt-2 border-t-2 border-dashed border-ink/40">
        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={wishlistOnly}
            onChange={(e) => setWishlistOnly(e.target.checked)}
            className="w-4 h-4 accent-ink border-2 border-ink"
          />
          <span className="font-mono text-xs font-bold uppercase">
            Saved / Wishlist Only ({wishlist.length})
          </span>
        </label>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full flex items-center justify-center gap-2 font-mono text-xs font-bold uppercase py-2.5 border-2 border-ink bg-bone hover:bg-mustard transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-bone min-h-screen pb-20 lg:pb-12">
      {/* Header Banner */}
      <section className="border-b-2 border-ink bg-mustard py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase bg-bone border-2 border-ink px-2 py-0.5 inline-block mb-2">
              {filteredProducts.length} of {products.length} 1-of-1 pieces
            </span>
            <h1 className="font-display text-5xl sm:text-6xl uppercase tracking-tight leading-none">
              The Racks
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="font-mono text-xs font-bold uppercase">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="font-mono text-xs font-bold uppercase bg-bone border-2 border-ink px-3 py-2 shadow-brutal-sm"
            >
              <option value="featured">Featured / Drop</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="era-oldest">Oldest Era First</option>
            </select>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 border-2 border-ink bg-bone p-5 shadow-brutal">
            <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-ink">
              <h2 className="font-display text-2xl uppercase">Filters</h2>
              {activeFilterCount > 0 && (
                <span className="font-mono text-[11px] font-bold bg-tomato border border-ink px-2 py-0.5">
                  {activeFilterCount} active
                </span>
              )}
            </div>
            <FilterControls />
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="stitched-box p-10 text-center space-y-4">
              <h2 className="font-display text-3xl uppercase">Nothing matched those filters</h2>
              <p className="font-sans text-sm text-ink/80 max-w-md mx-auto">
                Since everything here is 1 of 1, specific size + category combos sell out fast. Clear a filter to see the rest of the rack.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="font-mono text-xs font-bold uppercase px-5 py-3 bg-ink text-bone border-2 border-ink shadow-brutal hover:bg-tomato hover:text-ink transition-colors"
              >
                Show All {products.length} Pieces
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  tiltDirection={index % 2 === 0 ? 'left' : 'right'}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sticky Filter Trigger */}
      <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-30">
        <button
          type="button"
          onClick={() => setMobileFilterOpen(true)}
          className="flex items-center gap-2 font-mono text-xs font-bold uppercase px-5 py-3 bg-ink text-bone border-2 border-bone shadow-brutal"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filter &amp; Sort {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
        </button>
      </div>

      {/* Mobile Bottom-Sheet Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <div
            className="fixed inset-0 bg-ink/50"
            onClick={() => setMobileFilterOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-h-[85vh] bg-bone border-t-2 border-ink flex flex-col shadow-brutal-lg">
            <div className="p-4 border-b-2 border-ink bg-mustard flex items-center justify-between">
              <h2 className="font-display text-2xl uppercase">Filter Racks</h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="w-9 h-9 bg-bone border-2 border-ink flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto">
              <FilterControls />
            </div>
            <div className="p-4 border-t-2 border-ink bg-bone-dim">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 bg-ink text-bone font-mono text-xs font-bold uppercase border-2 border-ink"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
