import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Star, ChevronDown } from 'lucide-react';
import { products, formatINR } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

const heroImg = 'https://images.pexels.com/photos/11216321/pexels-photo-11216321.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800';
const faqs = [
  ['How long do the fragrances last?', 'Our Eau de Parfum and Extrait compositions are made for lasting wear. Longevity varies with skin, weather and application.'],
  ['How do I choose a fragrance?', 'Explore by scent notes and personality, or open Scent AI for guided recommendations from our collection.'],
  ['Are your perfumes suitable for gifting?', 'Yes. Each fragrance is presented in refined packaging and can be selected as a thoughtful gift.'],
  ['How much is shipping?', 'Shipping is complimentary on orders over ₹3,000. Orders below that amount have a ₹149 shipping charge.'],
  ['Can I return an order?', 'For help with an order or return, contact our support team and include your order details.'],
];

function SectionHeading({ eyebrow, title, to = '/shop', action = 'Explore all' }) {
  return <div className="mb-6 flex items-end justify-between gap-3 sm:mb-8"><div><p className="eyebrow">{eyebrow}</p><h2 className="section-title mt-1.5">{title}</h2></div><Link to={to} className="group mb-1 flex shrink-0 items-center gap-1.5 text-[10px] uppercase tracking-[0.15em] text-gold-300 sm:gap-2 sm:text-xs sm:tracking-[0.2em]">{action}<ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></Link></div>;
}

export default function Home() {
  const { addItem } = useCart();
  const [openFaq, setOpenFaq] = useState(0);
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const best = products.filter((p) => p.bestSeller).slice(0, 4);
  const arrivals = products.filter((p) => p.isNew).slice(0, 4);
  const heroProduct = products[0];
  const personalities = [
    { name: 'The Bold', mood: 'Smoky · Spiced · Magnetic', product: products.find((p) => p.notes.base.includes('Oud')) },
    { name: 'The Romantic', mood: 'Floral · Soft · Radiant', product: products.find((p) => p.notes.heart.includes('Damask Rose')) },
    { name: 'The Dreamer', mood: 'Warm · Golden · Enveloping', product: products.find((p) => p.notes.base.includes('Vanilla')) },
    { name: 'The Free Spirit', mood: 'Fresh · Bright · Effortless', product: products.find((p) => p.notes.top.includes('Sicilian Bergamot')) },
  ];

  return (
    <div className="overflow-hidden">
      <section className="relative flex min-h-[min(620px,calc(100svh-4rem))] items-center overflow-hidden pt-16 md:min-h-[min(760px,76vh)] md:pt-20">
        <img src={heroImg} alt="A luxury perfume bottle in warm light" className="absolute inset-0 h-full w-full object-cover object-center opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/75 to-ink-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-ink-950/10" />
        <div className="relative mx-auto w-full max-w-7xl px-5 py-8 sm:py-12 md:px-8 md:py-16">
          <div className="max-w-2xl">
            <p className="eyebrow animate-fade">The Art of Fine Fragrance</p>
            <h1 className="animate-fadeUp mt-4 font-serif text-[clamp(2.6rem,8vw,5.5rem)] font-medium leading-[0.98] text-white sm:mt-6">
              Wear a Memory.<br /><span className="italic text-gold-400">Leave a Legend.</span>
            </h1>
            <p className="animate-fadeUp mt-5 max-w-lg text-sm leading-relaxed text-neutral-300 sm:mt-7 sm:text-base md:text-lg">Rare oud, heritage roses and masterful blends — handcrafted luxury perfumes for those who enter a room and change it.</p>
            <div className="animate-fadeUp mt-7 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
              <Link to="/shop" className="btn-gold group !px-5 !py-3 sm:!px-8">Explore Collection<ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></Link>
              <a href="#scent-ai" className="btn-outline !px-5 !py-3 sm:!px-8"><Sparkles size={15} />Try Scent AI</a>
            </div>
            <div className="mt-8 flex max-w-md items-center justify-between gap-3 text-neutral-400 sm:mt-12 sm:justify-start sm:gap-8">
              <div><p className="font-serif text-xl text-gold-300 sm:text-2xl">14+</p><p className="text-[9px] uppercase tracking-[0.12em] sm:text-[11px] sm:tracking-widest">Signature Scents</p></div><div className="h-7 w-px bg-white/10 sm:h-8" />
              <div><p className="font-serif text-xl text-gold-300 sm:text-2xl">4.8★</p><p className="text-[9px] uppercase tracking-[0.12em] sm:text-[11px] sm:tracking-widest">Average Rating</p></div><div className="h-7 w-px bg-white/10 sm:h-8" />
              <div><p className="font-serif text-xl text-gold-300 sm:text-2xl">100%</p><p className="text-[9px] uppercase tracking-[0.12em] sm:text-[11px] sm:tracking-widest">Cruelty Free</p></div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Shop by fragrance collection" className="mx-auto max-w-7xl px-4 pb-8 pt-3 sm:px-5 sm:pb-10 sm:pt-5 md:px-8">
        <div className="mb-4 sm:mb-5"><p className="eyebrow">Find your signature</p><h2 className="mt-1 font-serif text-2xl text-white sm:text-3xl">Explore by Collection</h2></div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {[
            { title: "Men's Collection", label: 'Bold woods · Refined spice', gender: 'Men' },
            { title: "Women's Collection", label: 'Radiant florals · Warm elegance', gender: 'Women' },
            { title: 'Unisex Collection', label: 'Distinctive scents · Made to share', gender: 'Unisex' },
          ].map(({ title, label, gender }) => {
            const cover = products.find((product) => product.gender === gender);
            return <Link key={gender} to={`/shop?cat=${gender}`} className="group relative flex min-h-44 items-end overflow-hidden border border-gold-400/20 bg-ink-900 p-4 sm:min-h-56 sm:p-5 md:min-h-64">
              <img src={cover.image} alt={`${title} perfume collection`} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50 transition duration-700 group-hover:scale-105 group-hover:opacity-65" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/35 to-transparent" />
              <span className="relative block"><span className="block text-[9px] uppercase tracking-[0.2em] text-gold-300 sm:text-[10px] sm:tracking-[0.25em]">{label}</span><span className="mt-1 block font-serif text-2xl text-white sm:text-3xl">{title}</span><span className="mt-2 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-neutral-300">Discover the edit <ArrowRight size={13} className="text-gold-300 transition-transform group-hover:translate-x-1" /></span></span>
            </Link>;
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-5 sm:pb-14 sm:pt-8 md:px-8">
        <div className="mb-4 flex items-end justify-between"><div><p className="eyebrow">Discover your next signature</p><h2 className="mt-1 font-serif text-2xl text-white sm:text-3xl">Shop by collection</h2></div><Link to="/shop" className="text-[10px] uppercase tracking-widest text-gold-300">All scents →</Link></div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
          {[
            { title: 'The Gift Edit', text: 'Considered gifts, beautifully presented', img: products[1].image, to: '/shop' },
            { title: 'New Arrivals', text: 'Meet the latest compositions', img: arrivals[0]?.image || products[3].image, to: '/shop?sort=new' },
            { title: 'The Oud Collection', text: 'Deep woods and rare resins', img: products.find((p) => p.notes.base.includes('Oud'))?.image || products[0].image, to: '/shop?cat=Unisex' },
            { title: 'Signature Scents', text: 'Find the one that feels like you', img: products[2].image, to: '/shop' },
          ].map((item) => <Link key={item.title} to={item.to} className="group relative flex min-h-36 items-end overflow-hidden border border-white/10 bg-ink-900 p-3 sm:min-h-52 sm:p-5"><img src={item.img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-700 group-hover:scale-105 group-hover:opacity-60" /><span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/45 to-transparent" /><span className="relative"><span className="font-serif text-lg leading-tight text-white sm:text-2xl">{item.title}</span><span className="mt-1 block text-[10px] leading-snug text-neutral-300 sm:text-xs">{item.text}</span></span></Link>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-5 sm:pb-16 md:px-8"><SectionHeading eyebrow="Curated for you" title="Featured Perfumes" /><div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div></section>

      <section className="border-y border-gold-400/15 bg-ink-900"><div className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-10 sm:py-14 md:grid-cols-2 md:gap-12 md:px-8 md:py-20"><div className="relative order-2 md:order-1"><img src="https://images.pexels.com/photos/8624586/pexels-photo-8624586.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Perfume bottles on a golden tray" className="aspect-[4/3] w-full object-cover" /></div><div className="order-1 md:order-2"><p className="eyebrow">Our Craft</p><h2 className="section-title mt-2">Where Indian Heritage Meets <span className="italic text-gold-300">French Finesse</span></h2><p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:mt-6 sm:text-base">Every Blabli &amp; Blu composition begins in our Mumbai atelier — Kannauj attars, Mysore sandalwood and Kashmiri saffron, blended with time-honoured French techniques. No shortcuts, no compromises, only perfume worth remembering.</p><ul className="mt-5 space-y-3 text-sm text-neutral-300 sm:mt-7 sm:space-y-4">{['Rare, ethically sourced natural ingredients', 'Hand-filled in small numbered batches', '24-hour long-lasting extrait concentrations'].map((point) => <li key={point} className="flex items-center gap-3"><span className="h-px w-6 shrink-0 bg-gold-400" />{point}</li>)}</ul></div></div></section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-16 md:px-8"><SectionHeading eyebrow="Loved by thousands" title="Our Best Sellers" /><div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">{best.map((p) => <ProductCard key={p.id} product={p} />)}</div></section>

      <section className="border-y border-white/5 bg-gradient-to-br from-ink-900 to-ink-950"><div className="mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-16 md:px-8"><SectionHeading eyebrow="Meet the latest" title="New Arrivals" /><div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">{arrivals.map((p) => <ProductCard key={p.id} product={p} />)}</div></div></section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-16 md:px-8"><div className="mb-6 text-center sm:mb-8"><p className="eyebrow">Find your fragrance mood</p><h2 className="section-title mt-1.5">Perfumes for Every Personality</h2><p className="mx-auto mt-2 max-w-lg text-xs text-neutral-400 sm:text-sm">Four ways to wear your story. Find the composition that feels unmistakably yours.</p></div><div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">{personalities.map(({ name, mood, product }) => product && <Link key={name} to={`/product/${product.id}`} className="group relative min-h-48 overflow-hidden border border-gold-400/20 bg-ink-900 sm:min-h-64"><img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover opacity-50 transition duration-700 group-hover:scale-105 group-hover:opacity-70" /><span className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" /><span className="absolute inset-x-0 bottom-0 p-3 sm:p-5"><span className="block text-[9px] uppercase tracking-[0.15em] text-gold-300 sm:text-[10px] sm:tracking-[0.25em]">{mood}</span><span className="mt-1 block font-serif text-xl text-white sm:text-2xl">{name}</span><span className="mt-1 block text-[11px] text-neutral-300">Discover {product.name} <ArrowRight size={12} className="inline" /></span></span></Link>)}</div></section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-5 sm:pb-16 md:px-8"><div className="relative grid items-center gap-6 overflow-hidden border border-gold-400/20 bg-ink-900 p-5 sm:p-8 md:grid-cols-[1fr_auto] md:p-12"><div className="pointer-events-none absolute -right-8 -top-16 h-56 w-56 rounded-full bg-gold-400/5 blur-3xl" /><div className="relative"><p className="eyebrow">Scent of the season</p><h2 className="mt-2 font-serif text-3xl text-white sm:text-4xl">{heroProduct.name}</h2><p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-400">{heroProduct.tagline} — {heroProduct.notes.base.join(', ')}. A signature composition with presence and depth.</p><div className="mt-5 flex flex-wrap items-center gap-4"><span className="font-serif text-2xl text-gold-300 sm:text-3xl">{formatINR(heroProduct.price)}</span><button onClick={() => addItem(heroProduct.id)} className="btn-gold !px-5 !py-2.5">Add to Cart</button><Link to={`/product/${heroProduct.id}`} className="text-xs uppercase tracking-widest text-neutral-400 hover:text-gold-300">Discover</Link></div></div><Link to={`/product/${heroProduct.id}`} className="relative mx-auto block w-40 sm:w-52 md:mx-0"><img src={heroProduct.image} alt={heroProduct.name} className="aspect-[3/4] w-full object-cover" /><span className="absolute left-2 top-2 flex items-center gap-1 bg-ink-950/85 px-2 py-1 text-[10px] text-gold-300"><Star size={11} className="fill-gold-400 text-gold-400" />{heroProduct.rating} · {heroProduct.reviews} reviews</span></Link></div></section>

      <section id="faqs" className="scroll-mt-24 border-y border-white/5 bg-ink-900"><div className="mx-auto max-w-3xl px-5 py-10 sm:py-14 md:px-8"><div className="mb-5 text-center sm:mb-7"><p className="eyebrow">A little more to know</p><h2 className="section-title mt-1.5">Questions, Answered</h2></div><div className="divide-y divide-white/10 border-y border-white/10">{faqs.map(([question, answer], index) => <div key={question}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm text-neutral-100 sm:py-5 sm:text-base"><span>{question}</span><ChevronDown size={16} className={`shrink-0 text-gold-300 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} /></button>{openFaq === index && <p className="max-w-2xl pb-4 pr-8 text-xs leading-relaxed text-neutral-400 sm:pb-5 sm:text-sm">{answer}</p>}</div>)}</div><div className="mt-5 text-center"><Link to="/shop" className="text-[10px] uppercase tracking-[0.2em] text-gold-300">Explore all collections <ArrowRight className="ml-1 inline" size={13} /></Link></div></div></section>
    </div>
  );
}
