import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  ShoppingBag,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
} from 'lucide-react';
import { getProduct, formatINR, products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProduct(id);
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setQty(1);
    setImgIdx(0);
  }, [id]);

  if (!product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-5 pt-20 text-center">
        <p className="font-serif text-4xl text-white">Fragrance not found</p>
        <Link to="/shop" className="btn-outline">
          <ArrowLeft size={14} /> Back to Shop
        </Link>
      </div>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;
  const related = products
    .filter((p) => p.id !== product.id && p.gender === product.gender)
    .slice(0, 4);
  const noteRows = [
    ['Top Notes', product.notes.top],
    ['Heart Notes', product.notes.heart],
    ['Base Notes', product.notes.base],
  ];

  return (
    <div className="pt-20 md:pt-24">
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          <Link to="/" className="hover:text-gold-300">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-gold-300">Shop</Link>
          <ChevronRight size={12} />
          <span className="text-gold-300">{product.name}</span>
        </nav>

        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[3/4] overflow-hidden border border-white/5 bg-ink-900">
              <img
                key={imgIdx}
                src={gallery[imgIdx]}
                alt={product.name}
                className="h-full w-full animate-fade object-cover"
              />
              {discount > 0 && (
                <span className="absolute left-4 top-4 bg-gold-400 px-3 py-1 text-xs font-medium tracking-wider text-ink-950">
                  SAVE {discount}%
                </span>
              )}
            </div>
            <div className="mt-4 flex gap-3">
              {gallery.map((g, i) => (
                <button
                  key={g}
                  onClick={() => setImgIdx(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`aspect-square w-20 overflow-hidden border transition-all ${
                    i === imgIdx
                      ? 'border-gold-400'
                      : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={g} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center justify-between">
              <p className="eyebrow">{product.gender} · {product.size}</p>
              {product.isNew && (
                <span className="bg-gold-400 px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest text-ink-950">
                  New Arrival
                </span>
              )}
            </div>
            <h1 className="mt-4 font-serif text-4xl font-medium text-white md:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 font-serif text-lg italic text-neutral-400">
              {product.tagline}
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm">
              <div className="flex text-gold-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < Math.round(product.rating) ? 'currentColor' : 'none'}
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span className="text-neutral-400">
                {product.rating} · {product.reviews} reviews
              </span>
            </div>

            <div className="mt-6 flex items-end gap-4">
              <span className="font-serif text-4xl text-gold-300">
                {formatINR(product.price)}
              </span>
              {product.oldPrice && (
                <>
                  <span className="pb-1 text-lg text-neutral-600 line-through">
                    {formatINR(product.oldPrice)}
                  </span>
                  <span className="pb-1.5 text-xs uppercase tracking-wider text-emerald-400">
                    Save {formatINR(product.oldPrice - product.price)}
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-neutral-500">
              Inclusive of all taxes · Free shipping over ₹3,000
            </p>

            <p className="mt-7 leading-relaxed text-neutral-300">{product.longDesc}</p>

            {/* Notes pyramid */}
            <div className="mt-8 border border-white/5 bg-ink-900 p-6">
              <p className="eyebrow">Fragrance Notes</p>
              <div className="mt-5 space-y-4">
                {noteRows.map(([label, notes], i) => (
                  <div key={label} className="flex items-center gap-4">
                    <span className="w-24 shrink-0 text-[11px] uppercase tracking-widest text-neutral-500">
                      {label}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {notes.map((n) => (
                        <span
                          key={n}
                          className={`border px-3 py-1 text-xs ${
                            i === 0
                              ? 'border-white/10 text-neutral-300'
                              : i === 1
                              ? 'border-gold-400/40 text-gold-200'
                              : 'border-gold-400/70 bg-gold-400/10 text-gold-300'
                          }`}
                        >
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Qty + Add to cart */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center border border-white/10">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-12 w-12 items-center justify-center text-neutral-400 transition-colors hover:text-gold-300"
                >
                  <Minus size={15} />
                </button>
                <span className="w-10 text-center text-sm text-white">{qty}</span>
                <button
                  onClick={() => setQty(Math.min(10, qty + 1))}
                  aria-label="Increase quantity"
                  className="flex h-12 w-12 items-center justify-center text-neutral-400 transition-colors hover:text-gold-300"
                >
                  <Plus size={15} />
                </button>
              </div>
              <button onClick={() => addItem(product.id, qty)} className="btn-gold flex-1 sm:flex-none">
                <ShoppingBag size={16} />
                Add to Cart — {formatINR(product.price * qty)}
              </button>
            </div>

            {/* Trust row */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
              {[
                [Truck, 'Free shipping over ₹3,000'],
                [RotateCcw, '7-day easy returns'],
                [ShieldCheck, '100% authentic promise'],
              ].map(([Icon, text]) => (
                <div key={text} className="flex flex-col items-center gap-2 text-center">
                  <Icon size={18} className="text-gold-400" strokeWidth={1.5} />
                  <span className="text-[11px] leading-snug text-neutral-400">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-24">
            <p className="eyebrow">You May Also Love</p>
            <h2 className="section-title mt-2">Similar Fragrances</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
