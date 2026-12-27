import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toast } = useCart();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!toast) {
      setVisible(false);
      return undefined;
    }
    setVisible(true);
    const timeout = window.setTimeout(() => setVisible(false), 2300);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,calc(env(safe-area-inset-bottom)+0.75rem))] z-[60] flex justify-center px-4 sm:bottom-7 sm:px-6" aria-live="polite" role="status">
      <div key={toast} className={`flex w-fit max-w-full items-center gap-2.5 border border-gold-400/40 bg-ink-900/95 px-4 py-3 shadow-2xl backdrop-blur transition-all duration-300 sm:gap-3 sm:px-5 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>
        <CheckCircle2 size={17} className="shrink-0 text-gold-400" />
        <p className="min-w-0 break-words text-center text-xs text-neutral-100 sm:text-sm">{toast}</p>
      </div>
    </div>
  );
}
