import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const category = params.get('cat') || 'All';
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');

  const setCategory = (cat) => {
    if (cat === 'All') params.delete('cat');
    else params.set('cat', cat);
    setParams(params, { replace: true });
  };

  const visible = useMemo(() => {
    let list = [...products];
    if (category !== 'All') list = list.filter((p) => p.gender === category);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((p) =>
        [p.name, p.tagline, p.longDesc, p.gender, ...p.notes.top, ...p.notes.heart, ...p.notes.base]
          .join(' ')
          .toLowerCase()
          .includes(q)
      );
    }
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (sort === 'featured')
      list.sort((a, b) => Number(b.featured || b.bestSeller) - Number(a.featured || a.bestSeller));
    return list;
  }, [category, query, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-32 pt-24 sm:px-5 sm:pb-28 md:px-8 md:pt-36">
      <div className="text-center">
        <p className="eyebrow">The Collection</p>
        <h1 className="section-title mt-2">Shop All Perfumes</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-neutral-400 md:mt-4">
          {visible.length} fragrances · free shipping on orders over ₹3,000
        </p>
      </div>

      {/* Search + filters */}
      <div className="sticky top-16 z-30 mt-6 border border-white/5 bg-ink-900/95 p-3 backdrop-blur md:mt-12 md:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <div className="relative w-full lg:max-w-xs">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search perfumes, notes like oud, rose…"
              className="w-full border border-white/10 bg-ink-950 py-2.5 pl-10 pr-9 text-sm text-neutral-100 placeholder-neutral-500 outline-none transition-colors focus:border-gold-400/50"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-gold-300"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['All', ...categories].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  category === cat
                    ? 'border-gold-400 bg-gold-400 text-ink-950'
                    : 'border-white/10 text-neutral-400 hover:border-gold-400/50 hover:text-gold-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between lg:justify-end lg:gap-2">
            <span className="text-xs text-neutral-500 lg:hidden">
              {visible.length} item{visible.length !== 1 && 's'}
            </span>
            <div className="flex items-center gap-2 text-neutral-400">
              <SlidersHorizontal size={14} />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-white/10 bg-ink-950 px-3 py-2 text-xs uppercase tracking-wider text-neutral-300 outline-none focus:border-gold-400/50"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      {visible.length > 0 ? (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 md:mt-10 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-14 text-center">
          <p className="font-serif text-2xl text-neutral-300">No fragrances found</p>
          <p className="mt-2 text-sm text-neutral-500">
            Try a different note or clear your search.
          </p>
          <button
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="btn-outline mt-6"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
