import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-900">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 md:px-8">
        <div>
          <p className="font-serif text-2xl font-semibold text-white">
            Blabli<span className="text-gold-400">&amp;</span>Blu
          </p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.4em] text-gold-400">
            Parfums
          </p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-400">
            Rare ingredients, timeless compositions. Luxury fragrances crafted
            for those who leave a trace.
          </p>
          <div className="mt-6 flex gap-3 text-neutral-400">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-9 w-9 items-center justify-center border border-white/10 transition-all hover:border-gold-400/50 hover:text-gold-300"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="eyebrow">Shop</h4>
          <ul className="mt-5 space-y-3 text-sm text-neutral-400">
            <li><Link className="transition-colors hover:text-gold-300" to="/shop">All Perfumes</Link></li>
            <li><Link className="transition-colors hover:text-gold-300" to="/shop?cat=Men">For Men</Link></li>
            <li><Link className="transition-colors hover:text-gold-300" to="/shop?cat=Women">For Women</Link></li>
            <li><Link className="transition-colors hover:text-gold-300" to="/shop?cat=Unisex">Unisex</Link></li>
            <li><Link className="transition-colors hover:text-gold-300" to="/cart">Cart</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow">Company</h4>
          <ul className="mt-5 space-y-3 text-sm text-neutral-400">
            <li><Link className="transition-colors hover:text-gold-300" to="/">Our Story</Link></li>
            <li><Link className="transition-colors hover:text-gold-300" to="/#scent-ai">Scent AI</Link></li>
            <li><Link className="transition-colors hover:text-gold-300" to="/#faqs">FAQs</Link></li>
            <li><Link className="transition-colors hover:text-gold-300" to="/shop?sort=new">New Arrivals</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow">Contact</h4>
          <ul className="mt-5 space-y-4 text-sm text-neutral-400">
            <li className="flex items-start gap-3">
              <MapPin size={15} className="mt-0.5 shrink-0 text-gold-400" />
              <span>12 Linking Road, Bandra West, Mumbai 400050, India</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={15} className="shrink-0 text-gold-400" />
              <span>+91 98200 12345</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={15} className="shrink-0 text-gold-400" />
              <span>hello@blablibluparfums.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-neutral-600 md:flex-row md:px-8">
          <span>© 2026 Blabli &amp; Blu Parfums. Demo store — no real orders.</span>
          <span className="tracking-widest">LUXURY · CRAFT · HERITAGE</span>
        </div>
      </div>
    </footer>
  );
}
