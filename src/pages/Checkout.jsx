import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Lock, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/products';

export default function Checkout() {
  const { items, subtotal, clearCart, count } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(null);

  const shipping = subtotal >= 3000 || subtotal === 0 ? 0 : 149;
  const total = subtotal + shipping;

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    setErrors({ ...errors, [k]: undefined });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!/^[0-9]{10}$/.test(form.phone.replace(/\s/g, ''))) errs.phone = '10-digit phone needed';
    if (!form.address.trim()) errs.address = 'Required';
    if (!form.city.trim()) errs.city = 'Required';
    if (!/^[0-9]{6}$/.test(form.pincode)) errs.pincode = '6-digit PIN code';
    return errs;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    const order = {
      id: 'BB' + Date.now().toString().slice(-8),
      items: count,
      total,
      name: form.name,
      email: form.email,
    };
    setPlaced(order);
    clearCart();
    window.scrollTo({ top: 0 });
  };

  if (placed) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center px-5 py-32 text-center">
        <div className="animate-pop border border-gold-400/30 bg-ink-900 px-8 py-14 md:px-20">
          <CheckCircle2 size={52} className="mx-auto text-gold-400" strokeWidth={1.25} />
          <h1 className="mt-6 font-serif text-4xl text-white">Order Confirmed</h1>
          <p className="mt-3 text-sm text-neutral-400">
            Thank you, {placed.name}. Your order{' '}
            <span className="text-gold-300">#{placed.id}</span> is being wrapped
            in our signature gold box.
          </p>
          <div className="mx-auto mt-8 max-w-xs space-y-2 border-t border-white/10 pt-6 text-sm text-neutral-300">
            <div className="flex justify-between">
              <span className="text-neutral-500">Items</span>
              <span>{placed.items}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Total (demo)</span>
              <span className="text-gold-300">{formatINR(placed.total)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Confirmation sent to</span>
              <span>{placed.email}</span>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/shop" className="btn-gold">Continue Shopping</Link>
            <Link to="/" className="btn-outline">Back Home</Link>
          </div>
          <p className="mt-8 text-[11px] uppercase tracking-widest text-neutral-600">
            Demo checkout — no payment was processed
          </p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center gap-6 px-5 pt-20 text-center">
        <ShoppingBag size={32} className="text-gold-400" strokeWidth={1.5} />
        <h1 className="font-serif text-3xl text-white">Nothing to check out yet</h1>
        <button onClick={() => navigate('/shop')} className="btn-gold">
          Browse Perfumes
        </button>
      </div>
    );
  }

  const field =
    'w-full border border-white/10 bg-ink-950 px-4 py-3 text-sm text-neutral-100 placeholder-neutral-600 outline-none transition-colors focus:border-gold-400/50';
  const err = (k) => errors[k] && <p className="mt-1 text-xs text-red-400">{errors[k]}</p>;

  return (
    <div className="mx-auto max-w-7xl px-5 pb-28 pt-28 md:px-8 md:pt-36">
      <div>
        <p className="eyebrow">Final Step</p>
        <h1 className="section-title mt-2">Checkout</h1>
      </div>

      <form onSubmit={submit} className="mt-10 grid gap-12 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="border border-white/5 bg-ink-900 p-7">
            <h2 className="font-serif text-xl text-white">Contact Details</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-[11px] uppercase tracking-widest text-neutral-400">Full Name</label>
                <input className={field} placeholder="Aarav Sharma" value={form.name} onChange={set('name')} />
                {err('name')}
              </div>
              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-widest text-neutral-400">Email</label>
                <input className={field} placeholder="you@example.com" value={form.email} onChange={set('email')} />
                {err('email')}
              </div>
              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-widest text-neutral-400">Phone</label>
                <input className={field} placeholder="98200 12345" value={form.phone} onChange={set('phone')} />
                {err('phone')}
              </div>
            </div>
          </div>

          <div className="border border-white/5 bg-ink-900 p-7">
            <h2 className="font-serif text-xl text-white">Shipping Address</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-[11px] uppercase tracking-widest text-neutral-400">Address</label>
                <input className={field} placeholder="Flat 4B, Lotus Residency, Hill Road" value={form.address} onChange={set('address')} />
                {err('address')}
              </div>
              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-widest text-neutral-400">City</label>
                <input className={field} placeholder="Mumbai" value={form.city} onChange={set('city')} />
                {err('city')}
              </div>
              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-widest text-neutral-400">PIN Code</label>
                <input className={field} placeholder="400050" value={form.pincode} onChange={set('pincode')} />
                {err('pincode')}
              </div>
            </div>
          </div>

          <div className="border border-gold-400/20 bg-ink-900 p-7">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-white">Payment</h2>
              <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-gold-300">
                <Lock size={12} /> Demo Mode
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              This is a demonstration store. In the live version you would pay
              by UPI, card or net-banking here. Simply place the order to see
              the full experience — no payment is taken.
            </p>
          </div>
        </div>

        {/* Summary */}
        <aside className="h-fit border border-white/5 bg-ink-900 p-7 lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl text-white">Your Order</h2>
          <ul className="mt-6 max-h-64 space-y-4 overflow-auto pr-1">
            {items.map(({ product, qty }) => (
              <li key={product.id} className="flex items-center gap-3">
                <img src={product.image} alt="" className="h-14 w-14 object-cover" />
                <div className="flex-1">
                  <p className="text-sm text-neutral-200">{product.name}</p>
                  <p className="text-xs text-neutral-500">Qty {qty}</p>
                </div>
                <span className="text-sm text-gold-300">{formatINR(product.price * qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
            <div className="flex justify-between text-neutral-400">
              <dt>Subtotal</dt>
              <dd className="text-neutral-200">{formatINR(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-neutral-400">
              <dt>Shipping</dt>
              <dd className={shipping === 0 ? 'text-emerald-400' : 'text-neutral-200'}>
                {shipping === 0 ? 'Free' : formatINR(shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-white/10 pt-3">
              <dt className="text-neutral-300">Total</dt>
              <dd className="font-serif text-2xl text-gold-300">{formatINR(total)}</dd>
            </div>
          </dl>
          <button type="submit" className="btn-gold mt-7 w-full">
            Place Order (Demo)
          </button>
          <button
            type="button"
            onClick={() => navigate('/cart')}
            className="mt-3 flex w-full items-center justify-center gap-2 py-2 text-xs uppercase tracking-[0.25em] text-neutral-500 hover:text-gold-300"
          >
            <ArrowLeft size={13} /> Back to Cart
          </button>
        </aside>
      </form>
    </div>
  );
}
