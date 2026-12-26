import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/products';

const heroImg =
  'https://images.pexels.com/photos/11216321/pexels-photo-11216321.jpeg?auto=compress&cs=tinysrgb&h=900&w=700';

export default function Home() {
  const { addItem } = useCart();
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const best = products.filter((p) => p.bestSeller).slice(0, 6);
  const heroProduct = products[0];

  return (
    <div>
      {/* ─── Hero ─── */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <img
          src={heroImg}
          alt="Luxury perfume bottle"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/75 to-ink-950/20" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-32 md:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow animate-fade">The Art of Fine Fragrance</p>
            <h1 className="animate-fadeUp mt-6 font-serif text-5xl font-medium leading-[1.1] text-white md:text-7xl">
              Wear a Memory.
              <br />
              <span className="text-gold-400 italic">Leave a Legend.</span>
            </h1>
            <p className="animate-fadeUp mt-7 max-w-lg text-base leading-relaxed text-neutral-300 md:text-lg">
              Rare oud, heritage roses and masterful blends — handcrafted
              luxury perfumes for those who enter a room and change it.
            </p>
            <div className="animate-fadeUp mt-10 flex flex-wrap gap-4">
              <Link to="/shop" className="btn-gold group">
                Explore Collection
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <a href="#scent-ai" className="btn-outline">
                <Sparkles size={15} />
                Try Scent AI
              </a>
            </div>
            <div className="mt-14 flex items-center gap-8 text-neutral-400">
              <div>
                <p className="font-serif text-2xl text-gold-300">14+</p>
                <p className="text-[11px] uppercase tracking-widest">Signature Scents</p>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <p className="font-serif text-2xl text-gold-300">4.8★</p>
                <p className="text-[11px] uppercase tracking-widest">Average Rating</p>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <p className="font-serif text-2xl text-gold-300">100%</p>
                <p className="text-[11px] uppercase tracking-widest">Cruelty Free</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold-400/70">
          <div className="h-14 w-px animate-pulse bg-gradient-to-b from-transparent via-gold-400 to-transparent" />
        </div>
      </section>

      {/* ─── Category strip ─── */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {['Men', 'Women', 'Unisex'].map((cat, i) => {
            const cover = products.find((p) => p.gender === cat);
            return (
              <Link
                key={cat}
                to={`/shop?cat=${cat}`}
                className="group relative h-64 overflow-hidden border border-white/5"
              >
                <img
                  src={cover.image}
                  alt={`Perfumes for ${cat}`}
                  className="h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.35em] text-gold-400">
                      {['Bold & Intense', 'Elegant & Radiant', 'For Every Muse'][i]}
                    </p>
                    <p className="mt-1 font-serif text-3xl text-white">{cat}</p>
                  </div>
                  <ArrowRight
                    size={20}
                    className="text-gold-400 transition-transform duration-300 group-hover:translate-x-2"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ─── Featured ─── */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="mb-8 flex items-end justify-between md:mb-10">
          <div>
            <p className="eyebrow">Curated Selection</p>
            <h2 className="section-title mt-2">Featured Perfumes</h2>
          </div>
          <Link
            to="/shop"
            className="group hidden items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold-300 sm:flex"
          >
            View All
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ─── Story band ─── */}
      <section className="relative overflow-hidden border-y border-white/5 bg-ink-900">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:px-8">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/8624586/pexels-photo-8624586.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Perfume bottles on a golden tray"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute -bottom-5 -right-5 hidden border border-gold-400/30 bg-ink-950 px-8 py-6 md:block">
              <p className="font-serif text-4xl text-gold-400">Est. 2018</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                Mumbai, India
              </p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Our Craft</p>
            <h2 className="section-title mt-2">
              Where Indian Heritage Meets <span className="italic text-gold-300">French Finesse</span>
            </h2>
            <p className="mt-6 leading-relaxed text-neutral-400">
              Every Blabli &amp; Blu composition begins in our Mumbai atelier —
              Kannauj attars, Mysore sandalwood and Kashmiri saffron, blended
              with time-honoured French techniques. No shortcuts, no compromises,
              only perfume worth remembering.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                'Rare, ethically sourced natural ingredients',
                'Hand-filled in small numbered batches',
                '24-hour long-lasting extrait concentrations',
              ].map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm text-neutral-300">
                  <span className="h-px w-6 bg-gold-400" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── Best sellers ─── */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="mb-8 text-center md:mb-10">
          <p className="eyebrow">Loved by Thousands</p>
          <h2 className="section-title mt-2">Our Best Sellers</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {best.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/shop" className="btn-outline">
            Shop the Full Collection
          </Link>
        </div>
      </section>

      {/* ─── Spotlight CTA ─── */}
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <div className="relative overflow-hidden border border-gold-400/20 bg-gradient-to-r from-ink-900 via-ink-850 to-ink-900">
          <div className="grid items-center gap-10 p-10 md:grid-cols-3 md:p-14">
            <div className="md:col-span-2">
              <p className="eyebrow">Scent of the Season</p>
              <h2 className="mt-3 font-serif text-4xl font-medium text-white md:text-5xl">
                {heroProduct.name}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
                {heroProduct.tagline} — {heroProduct.notes.base.join(', ')}.
                Our most awarded composition of the year.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <span className="font-serif text-3xl text-gold-300">
                  {formatINR(heroProduct.price)}
                </span>
                <button
                  onClick={() => addItem(heroProduct.id)}
                  className="btn-gold !px-6 !py-2.5"
                >
                  Add to Cart
                </button>
                <Link
                  to={`/product/${heroProduct.id}`}
                  className="text-xs uppercase tracking-[0.25em] text-neutral-400 underline-offset-4 hover:text-gold-300 hover:underline"
                >
                  Discover
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-56 md:w-full">
              <img
                src={heroProduct.image}
                alt={heroProduct.name}
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="absolute -left-3 top-4 flex items-center gap-1.5 bg-ink-950/85 px-3 py-1.5 backdrop-blur">
                <Star size={12} className="fill-gold-400 text-gold-400" />
                <span className="text-xs text-gold-300">4.9 · 212 reviews</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
