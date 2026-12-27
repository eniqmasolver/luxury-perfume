import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, RotateCcw, ChevronDown } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { filterProducts, getProductFilterOptions } from '../utils/filterProducts';

const filterOptions = getProductFilterOptions(products);
const sortOptions = [
  ['featured', 'Featured'],
  ['low', 'Price: Low to High'],
  ['high', 'Price: High to Low'],
  ['new', 'Newest'],
  ['rating', 'Top Rated'],
];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const categoryParam = params.get('cat');
  const category = categories.includes(categoryParam) ? categoryParam : 'All';
  const sortParam = params.get('sort');
  const sort = sortOptions.some(([value]) => value === sortParam) ? sortParam : 'featured';
  const typeParam = params.get('type');
  const type = filterOptions.types.includes(typeParam) ? typeParam : 'All';
  const noteParam = params.get('note');
  const note = filterOptions.notes.includes(noteParam) ? noteParam : 'All';
  const [query, setQuery] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [advancedOpen, setAdvancedOpen] = useState(false);

  const updateParam = (key, value, defaultValue = 'All') => {
    const next = new URLSearchParams(params);
    if (!value || value === defaultValue) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const visible = useMemo(() => filterProducts(products, {
    category,
    query,
    minPrice,
    maxPrice,
    type,
    note,
    sort,
  }), [category, query, minPrice, maxPrice, type, note, sort]);

  const hasFilters = category !== 'All' || query.trim() || minPrice !== '' || maxPrice !== '' || type !== 'All' || note !== 'All' || sort !== 'featured';
  const advancedCount = [minPrice !== '', maxPrice !== '', type !== 'All', note !== 'All'].filter(Boolean).length;
  const clearFilters = () => {
    setQuery('');
    setMinPrice('');
    setMaxPrice('');
    setParams(new URLSearchParams(), { replace: true });
  };

  const inputClass = 'min-w-0 w-full border border-white/10 bg-ink-950 px-3 py-2.5 text-sm text-neutral-100 outline-none transition-colors focus:border-gold-400/60';
  const selectClass = 'min-w-0 w-full appearance-none border border-white/10 bg-ink-950 px-3 py-2.5 text-xs text-neutral-200 outline-none transition-colors focus:border-gold-400/60';

  return (
    <div className="mx-auto max-w-7xl px-4 pb-32 pt-24 sm:px-5 sm:pb-28 md:px-8 md:pt-36">
      <div className="text-center">
        <p className="eyebrow">The Collection</p>
        <h1 className="section-title mt-2">Shop All Perfumes</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-neutral-400 md:mt-4">
          {visible.length} fragrance{visible.length !== 1 && 's'} · free shipping on orders over ₹3,000
        </p>
      </div>

      <section aria-label="Product filters" className="mt-5 border border-white/5 bg-ink-900/95 p-3 backdrop-blur sm:mt-8 sm:p-4">
        <div className="flex flex-col gap-2.5 sm:gap-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="relative min-w-0 flex-1">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search perfumes, notes like oud, rose…"
                aria-label="Search perfumes and notes"
                className={`${inputClass} py-2.5 pl-10 pr-9 text-base sm:text-sm`}
              />
              {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-gold-300"><X size={14} /></button>}
            </div>
            <label className="flex min-w-0 shrink-0 items-center gap-1.5 text-xs text-neutral-500 sm:gap-2">
              <SlidersHorizontal size={14} className="hidden sm:block" />
              <select aria-label="Sort products" value={sort} onChange={(event) => updateParam('sort', event.target.value, 'featured')} className="max-w-[132px] border border-white/10 bg-ink-950 px-2 py-2.5 text-[11px] text-neutral-200 outline-none focus:border-gold-400/60 sm:max-w-none sm:px-3 sm:text-xs">
                {sortOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
          </div>

          <div className="no-scrollbar -mx-1 flex flex-nowrap items-center gap-2 overflow-x-auto px-1 pb-0.5" aria-label="Filter by audience">
            {['All', ...categories].map((cat) => <button
              type="button"
              key={cat}
              aria-pressed={category === cat}
              onClick={() => updateParam('cat', cat)}
              className={`shrink-0 whitespace-nowrap border px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] transition-colors sm:px-4 sm:text-[11px] sm:tracking-[0.2em] ${category === cat ? 'border-gold-400 bg-gold-400 text-ink-950' : 'border-white/10 text-neutral-400 hover:border-gold-400/50 hover:text-gold-300'}`}
            >{cat}</button>)}
          </div>

          <div className="flex items-center justify-between gap-2">
            <button type="button" aria-expanded={advancedOpen} onClick={() => setAdvancedOpen((open) => !open)} className={`inline-flex min-h-10 items-center gap-2 border px-3 text-xs transition-colors ${advancedOpen || advancedCount ? 'border-gold-400/60 text-gold-300' : 'border-white/10 text-neutral-300'}`}>
              <SlidersHorizontal size={14} />Filters{advancedCount > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold-400 px-1 text-[10px] font-semibold text-ink-950">{advancedCount}</span>}<ChevronDown size={13} className={`transition-transform ${advancedOpen ? 'rotate-180' : ''}`} />
            </button>
            {hasFilters && <button type="button" onClick={clearFilters} className="inline-flex min-h-10 items-center gap-1.5 px-2 text-[10px] uppercase tracking-wider text-gold-300"><RotateCcw size={12} />Clear</button>}
          </div>

          <div className={`${advancedOpen ? 'grid' : 'hidden'} grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-3`}>
            <label className="min-w-0 text-[10px] uppercase tracking-wider text-neutral-500">
              Minimum price
              <input type="number" inputMode="numeric" min="0" max={filterOptions.maxPrice} step="100" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} placeholder={`₹${filterOptions.minPrice}`} className={`${inputClass} mt-1 text-base normal-case tracking-normal sm:text-sm`} />
            </label>
            <label className="min-w-0 text-[10px] uppercase tracking-wider text-neutral-500">
              Maximum price
              <input type="number" inputMode="numeric" min="0" max={filterOptions.maxPrice} step="100" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder={`₹${filterOptions.maxPrice}`} className={`${inputClass} mt-1 text-base normal-case tracking-normal sm:text-sm`} />
            </label>
            <label className="min-w-0 text-[10px] uppercase tracking-wider text-neutral-500">
              Fragrance type
              <select aria-label="Filter by fragrance type" value={type} onChange={(event) => updateParam('type', event.target.value)} className={`${selectClass} mt-1`}>
                <option value="All">All types</option>
                {filterOptions.types.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
            <label className="min-w-0 text-[10px] uppercase tracking-wider text-neutral-500">
              Fragrance note
              <select aria-label="Filter by fragrance note" value={note} onChange={(event) => updateParam('note', event.target.value)} className={`${selectClass} mt-1`}>
                <option value="All">All notes</option>
                {filterOptions.notes.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
          </div>
          {minPrice !== '' && maxPrice !== '' && Number(minPrice) > Number(maxPrice) && <p className="text-xs text-amber-300">Minimum price must be less than or equal to maximum price.</p>}
        </div>
      </section>

      <div className="mt-4 flex items-center justify-between text-xs text-neutral-500 sm:mt-5">
        <span>{visible.length} result{visible.length !== 1 && 's'}</span>
        {hasFilters && <span className="text-gold-300">Filters applied</span>}
      </div>

      {visible.length > 0 ? <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-5 md:mt-5 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((product) => <ProductCard key={product.id} product={product} />)}
      </div> : <div className="mt-10 border border-white/5 bg-ink-900 px-5 py-12 text-center sm:mt-14">
        <p className="font-serif text-2xl text-neutral-300">No fragrances found</p>
        <p className="mt-2 text-sm text-neutral-500">Try changing your price range, note, or other filters.</p>
        {hasFilters && <button type="button" onClick={clearFilters} className="btn-outline mt-6"><RotateCcw size={14} />Clear all filters</button>}
      </div>}
    </div>
  );
}
