import { useState, useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';
import ScentAI from './scentAI/ScentAI';

export default function ChatLauncher() {
  const [open, setOpen] = useState(false);

  // Allow anchors like /#scent-ai to open the chat
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === '#scent-ai') setOpen(true);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <ScentAI open={open} onClose={() => setOpen(false)} />
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close Scent AI' : 'Open Scent AI'}
        className={`group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex items-center gap-3 overflow-hidden rounded-full bg-gold-400 py-3 pl-4 pr-5 text-ink-950 shadow-[0_10px_40px_rgba(217,174,61,0.35)] transition-all duration-300 hover:bg-gold-300 active:scale-95 sm:bottom-6 sm:right-6 sm:py-3.5 ${
          open ? 'pointer-events-none scale-0 opacity-0' : ''
        }`}
      >
        <span className="relative flex h-6 w-6 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink-950/20" />
          <Sparkles size={18} className="relative" />
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.2em]">
          Scent AI
        </span>
      </button>
    </>
  );
}
