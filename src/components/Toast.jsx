import { CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-[60] w-max max-w-[90vw] -translate-x-1/2 animate-pop">
      <div className="flex items-center gap-3 border border-gold-400/40 bg-ink-900/95 px-5 py-3 shadow-2xl backdrop-blur">
        <CheckCircle2 size={17} className="shrink-0 text-gold-400" />
        <p className="text-sm text-neutral-100">{toast}</p>
      </div>
    </div>
  );
}
