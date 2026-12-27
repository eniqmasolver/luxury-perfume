import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Sparkles, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

const links = [
  { to: '/shop', label: 'Shop All' },
  { to: '/shop?cat=Men', label: 'For Him' },
  { to: '/shop?cat=Women', label: 'For Her' },
  { to: '/shop?cat=Unisex', label: 'Unisex' },
  { to: '/shop?sort=new', label: 'New Arrivals' },
];

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navCls =
    'relative px-1 text-[11px] uppercase tracking-[0.25em] transition-colors duration-300 hover:text-gold-300';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-950/95 shadow-[0_1px_0_0_rgba(217,174,61,0.25)] backdrop-blur'
          : 'bg-gradient-to-b from-ink-950/90 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-5 md:h-20 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-serif text-xl font-semibold tracking-wide text-white sm:text-2xl">
            Blabli<span className="text-gold-400">&amp;</span>Blu
          </span>
          <span className="mt-1 hidden text-[9px] uppercase tracking-[0.4em] text-gold-400 sm:block">
            Parfums
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              className={({ isActive }) =>
                `${navCls} ${
                  isActive && l.to === '/shop'
                    ? 'text-gold-300'
                    : 'text-neutral-300'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/shop"
            aria-label="Search perfumes"
            className="hidden text-neutral-300 transition-colors hover:text-gold-300 sm:block"
          >
            <Search size={19} strokeWidth={1.5} />
          </Link>
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative text-neutral-200 transition-colors hover:text-gold-300"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-400 px-1 text-[10px] font-semibold text-ink-950">
                {count}
              </span>
            )}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className="text-neutral-200 lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fade border-t border-white/5 bg-ink-950/98 px-5 py-4 backdrop-blur lg:hidden">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="block py-3 text-xs uppercase tracking-[0.3em] text-neutral-300 transition-colors hover:text-gold-300"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/#scent-ai"
            className="mt-2 flex items-center gap-2 border-t border-white/5 pt-4 text-xs uppercase tracking-[0.3em] text-gold-400"
          >
            <Sparkles size={14} /> Scent AI Demo
          </Link>
        </div>
      )}
    </header>
  );
}
