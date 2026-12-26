import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/products';

const FREE_SHIP = 3000;

export default function Cart() {
  const { items, subtotal, updateQty, removeItem, clearCart, count } = useCart();
  const shipping = subtotal >= FREE_SHIP || subtotal === 0 ? 0 : 149;
  const progress = Math.min(100, (subtotal / FREE_SHIP) * 100);

  if (items.length === 0) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center gap-6 px-5 pt-20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold-400/30">
          <ShoppingBag size={28} className="text-gold-400" strokeWidth={1.5} />
        </div>
        <div>
          <h1 className="font-serif text-4xl text-white">Your cart is empty</h1>
          <p className="mt-3 text-sm text-neutral-400">
            Discover your signature scent — the collection awaits.
          </p>
        </div>
        <Link to="/shop" className="btn-gold">
          Explore Perfumes <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 pb-28 pt-28 md:px-8 md:pt-36">
      <div>
        <p className="eyebrow">Almost Yours</p>
        <h1 className="section-title mt-2">Shopping Cart</h1>
        <p className="mt-2 text-sm text-neutral-400">{count} item{count !== 1 && 's'}</p>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          {/* Free shipping progress */}
          <div className="mb-6 border border-white/5 bg-ink-900 p-4">
            <p className="text-xs text-neutral-300">
              {shipping === 0 ? (
                <span className="text-gold-300">
                  You have unlocked free shipping.
                </span>
              ) : (
                <>
                  Add <span className="text-gold-300">{formatINR(FREE_SHIP - subtotal)}</span> more for free shipping.
                </>
              )}
            </p>
            <div className="mt-2 h-1 w-full bg-ink-700">
              <div
                className="h-full bg-gold-400 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <ul className="divide-y divide-white/5 border border-white/5">
            {items.map(({ product, qty }) => (
              <li key={product.id} className="flex gap-5 bg-ink-900 p-5">
                <Link
                  to={`/product/${product.id}`}
                  className="aspect-square w-24 shrink-0 overflow-hidden bg-ink-800 sm:w-28"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        to={`/product/${product.id}`}
                        className="font-serif text-xl text-white transition-colors hover:text-gold-300"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-neutral-500">
                        {product.size} · {product.gender}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="text-neutral-500 transition-colors hover:text-red-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-end justify-between pt-4">
                    <div className="flex items-center border border-white/10">
                      <button
                        onClick={() => updateQty(product.id, qty - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-9 w-9 items-center justify-center text-neutral-400 transition-colors hover:text-gold-300"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-8 text-center text-sm text-white">{qty}</span>
                      <button
                        onClick={() => updateQty(product.id, qty + 1)}
                        aria-label="Increase quantity"
                        className="flex h-9 w-9 items-center justify-center text-neutral-400 transition-colors hover:text-gold-300"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gold-300">
                        {formatINR(product.price * qty)}
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        {formatINR(product.price)} each
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-center justify-between">
            <Link
              to="/shop"
              className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-neutral-400 transition-colors hover:text-gold-300"
            >
              <ArrowLeft size={14} /> Continue Shopping
            </Link>
            <button
              onClick={clearCart}
              className="text-xs uppercase tracking-[0.25em] text-neutral-600 transition-colors hover:text-red-400"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Summary */}
        <aside className="h-fit border border-white/5 bg-ink-900 p-7 lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl text-white">Order Summary</h2>
          <dl className="mt-6 space-y-4 text-sm">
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
            <div className="flex justify-between text-neutral-400">
              <dt>Gift wrapping</dt>
              <dd className="text-gold-300">Complimentary</dd>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="flex justify-between">
                <dt className="text-neutral-300">Total</dt>
                <dd className="font-serif text-2xl text-gold-300">
                  {formatINR(subtotal + shipping)}
                </dd>
              </div>
            </div>
          </dl>
          <Link to="/checkout" className="btn-gold mt-7 w-full">
            Proceed to Checkout <ArrowRight size={15} />
          </Link>
          <p className="mt-4 text-center text-[11px] text-neutral-600">
            Demo store — no payment will be taken.
          </p>
        </aside>
      </div>
    </div>
  );
}
