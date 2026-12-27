import { Link } from 'react-router-dom';
import { Star, ShoppingBag } from 'lucide-react';
import { formatINR } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <div className="group relative flex flex-col overflow-hidden bg-ink-900 border border-white/5 transition-colors duration-300 hover:border-gold-400/30">
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-[4/5] overflow-hidden bg-ink-800 sm:aspect-[3/4]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
        <div className="absolute left-2 top-2 flex flex-col gap-1 sm:left-3 sm:top-3 sm:gap-1.5">
          {product.isNew && (
            <span className="bg-gold-400 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-widest text-ink-950 sm:px-2 sm:text-[10px]">
              New
            </span>
          )}
          {discount > 0 && (
            <span className="bg-ink-950/80 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-widest text-gold-300 sm:px-2 sm:text-[10px]">
              {discount}% off
            </span>
          )}
        </div>
        <span className="absolute right-2 top-2 hidden border border-white/15 bg-ink-950/60 px-2 py-0.5 text-[10px] uppercase tracking-widest text-neutral-300 backdrop-blur-sm sm:block">
          {product.gender}
        </span>
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-0.5 p-2.5 sm:gap-1 sm:p-4">
        <div className="flex items-center gap-1 text-[11px] text-gold-400 sm:text-xs">
          <Star size={11} fill="currentColor" strokeWidth={0} className="sm:hidden" />
          <Star size={12} fill="currentColor" strokeWidth={0} className="hidden sm:block" />
          <span className="text-neutral-400">
            {product.rating}
            <span className="hidden sm:inline"> ({product.reviews})</span>
          </span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="break-words font-serif text-base font-medium leading-tight text-white transition-colors group-hover:text-gold-300 sm:text-xl">
            {product.name}
          </h3>
        </Link>
        <p className="line-clamp-2 text-[11px] leading-snug text-neutral-500 sm:line-clamp-1 sm:text-xs">{product.tagline}</p>
        <div className="mt-auto flex items-center justify-between gap-1.5 pt-2 sm:gap-2 sm:pt-3">
          <div className="min-w-0">
            <span className="text-sm font-medium text-gold-300 sm:text-base">
              {formatINR(product.price)}
            </span>
            {product.oldPrice && (
              <span className="ml-1 text-[10px] text-neutral-600 line-through sm:ml-2 sm:text-xs">
                {formatINR(product.oldPrice)}
              </span>
            )}
          </div>
          <button
            onClick={() => addItem(product.id)}
            aria-label={`Add ${product.name} to cart`}
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-gold-400/40 text-gold-300 transition-all duration-300 hover:bg-gold-400 hover:text-ink-950 active:scale-95 sm:h-9 sm:w-9"
          >
            <ShoppingBag size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
