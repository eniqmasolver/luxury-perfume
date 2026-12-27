import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Sparkles,
  Bot,
  RotateCcw,
  Send,
  ShoppingBag,
  ArrowRight,
  Check,
} from 'lucide-react';
import { flow, recommend, parseFreeText } from './scentEngine';
import { products, formatINR } from '../../data/products';
import { useCart } from '../../context/CartContext';

let msgId = 0;
const nextId = () => ++msgId;

const WELCOME = {
  id: nextId(),
  from: 'ai',
  text:
    'Namaste, and welcome to Blabli & Blu. I am Scent AI, your personal fragrance concierge.',
};

export default function ScentAI({ open, onClose }) {
  const { addItem } = useCart();
  const [messages, setMessages] = useState([WELCOME]);
  const [step, setStep] = useState(0); // index into flow; === flow.length means done
  const [answers, setAnswers] = useState({});
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  const push = (msg) => setMessages((prev) => [...prev, { id: nextId(), ...msg }]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing, open]);

  // Accepts either a text string, or an array of products which is sent
  // as a short intro line plus visual product cards.
  const aiSay = (content, delay = 700) => {
    setTyping(true);
    return setTimeout(() => {
      setTyping(false);
      if (Array.isArray(content)) {
        push({
          from: 'ai',
          text:
            content.length > 1
              ? `Here are my ${content.length} curated picks for you:`
              : 'I think you will love this one:',
          products: content,
        });
      } else {
        push({ from: 'ai', text: content });
      }
    }, delay);
  };

  const handleOption = (value) => {
    const key = flow[step].key;
    const nextAnswers = { ...answers, [key]: value };
    setAnswers(nextAnswers);
    push({ from: 'user', text: value });

    const nextStep = step + 1;
    if (nextStep < flow.length) {
      setStep(nextStep);
      aiSay(flow[nextStep].ask);
    } else {
      setStep(flow.length);
      const picks = recommend(nextAnswers);
      aiSay(picks, 900);
    }
  };

  const handleSend = (e) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput('');
    push({ from: 'user', text });

    const stepKey = step < flow.length ? flow[step].key : null;
    const patch = parseFreeText(text, stepKey);

    if (patch) {
      const nextAnswers = { ...answers, ...patch };
      setAnswers(nextAnswers);
      const nextStep = flow.findIndex((f, i) => i >= step && !nextAnswers[f.key]);
      if (nextStep !== -1) {
        setStep(nextStep);
        aiSay(flow[nextStep].ask);
      } else {
        setStep(flow.length);
        const picks = recommend(nextAnswers);
        aiSay(picks, 900);
      }
      return;
    }

    // Keyword search across the catalogue (English + Hinglish handled above)
    const q = text.toLowerCase();
    const found = products.filter((p) =>
      [p.name, p.tagline, p.longDesc, ...p.notes.top, ...p.notes.heart, ...p.notes.base]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
    if (found.length) {
      aiSay(found.slice(0, 3), 800);
    } else {
      aiSay(
        'I could not find that in our collection yet. Try a note like "oud", "rose", "vanilla" — or restart so I can find your signature scent together.',
        800
      );
    }
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    push({ from: 'ai', text: 'Let us begin again. ' + flow[0].ask });
  };

  const current = flow[step];

  return (
    <div
      id="scent-ai"
      className={`fixed z-50 flex flex-col overflow-hidden border border-gold-400/25 bg-ink-950/98 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur transition-all duration-300 ${
        open
          ? 'inset-x-2 bottom-[max(0.5rem,env(safe-area-inset-bottom))] top-[max(4.5rem,env(safe-area-inset-top))] w-auto max-w-[calc(100vw-1rem)] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:top-auto sm:h-[min(600px,calc(100dvh-3rem))] sm:w-[400px]'
          : 'pointer-events-none bottom-6 right-6 h-0 w-0 opacity-0'
      }`}
      aria-hidden={!open}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-ink-900 to-ink-850 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/40 bg-gold-400/10">
            <Sparkles size={16} className="text-gold-400" />
          </div>
          <div>
            <p className="text-sm font-medium tracking-wide text-white">Scent AI</p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-gold-400">
              Fragrance Concierge · Demo
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={restart}
            aria-label="Restart chat"
            title="Restart chat"
            className="flex h-8 w-8 items-center justify-center text-neutral-400 transition-colors hover:text-gold-300"
          >
            <RotateCcw size={15} />
          </button>
          <button
            onClick={onClose}
            aria-label="Close chat"
            className="flex h-8 w-8 items-center justify-center text-neutral-400 transition-colors hover:text-gold-300"
          >
            <X size={17} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-5">
        {messages.map((m) =>
          m.from === 'ai' ? (
            <div key={m.id} className="flex items-start gap-2.5">
              <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-400/15">
                <Bot size={12} className="text-gold-400" />
              </div>
              <div className="max-w-[85%] space-y-3">
                <div className="animate-pop whitespace-pre-line rounded-lg rounded-tl-none border border-white/5 bg-ink-850 px-4 py-3 text-[13px] leading-relaxed text-neutral-200">
                  {m.text}
                </div>
                {m.products && (
                  <div className="space-y-2">
                    {m.products.map((p) => (
                      <ChatProductCard key={p.id} product={p} onClose={onClose} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div key={m.id} className="flex justify-end">
              <div className="animate-pop max-w-[85%] rounded-lg rounded-tr-none bg-gold-400 px-4 py-2.5 text-[13px] font-medium text-ink-950">
                {m.text}
              </div>
            </div>
          )
        )}

        {typing && (
          <div className="flex items-center gap-2.5">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-400/15">
              <Bot size={12} className="text-gold-400" />
            </div>
            <div className="flex gap-1 rounded-lg rounded-tl-none bg-ink-850 px-4 py-3">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold-400"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Options / input */}
      <div className="border-t border-white/10 bg-ink-900 px-4 py-4">
        {step < flow.length ? (
          <div className="flex flex-wrap gap-2">
            {current.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleOption(opt)}
                className="border border-gold-400/35 px-3.5 py-2 text-xs text-gold-200 transition-all duration-200 hover:bg-gold-400 hover:text-ink-950 active:scale-95"
              >
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <p className="mb-2 text-center text-[10px] uppercase tracking-[0.25em] text-neutral-500">
            Ask about any note, or restart to begin again
          </p>
        )}
        <form onSubmit={handleSend} className="mt-2 flex items-center gap-2 border border-white/10 bg-ink-950 px-4 py-1.5 focus-within:border-gold-400/50">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type in English or Hindi…"
            className="flex-1 bg-transparent py-2 text-sm text-neutral-100 placeholder-neutral-600 outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="flex h-8 w-8 items-center justify-center text-gold-400 transition-colors hover:text-gold-300 disabled:opacity-30"
            disabled={!input.trim()}
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}

function ChatProductCard({ product, onClose }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="animate-pop w-full overflow-hidden border border-gold-400/25 bg-ink-900 transition-colors hover:border-gold-400/45">
      <div className="flex gap-3 p-3">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-24 w-20 shrink-0 object-cover"
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-2">
            <p className="font-serif text-base leading-tight text-white">{product.name}</p>
            <span className="shrink-0 text-sm font-medium text-gold-300">
              {formatINR(product.price)}
            </span>
          </div>
          <p className="mt-0.5 text-[11px] uppercase tracking-wider text-neutral-500">
            {product.gender} · {product.size}
          </p>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-400">
            {product.tagline}
          </p>
        </div>
      </div>
      <div className="flex gap-2 border-t border-white/5 px-3 py-2.5">
        <Link
          to={`/product/${product.id}`}
          onClick={onClose}
          className="flex flex-1 items-center justify-center gap-1.5 border border-gold-400/40 py-2 text-[10px] font-medium uppercase tracking-[0.15em] text-gold-300 transition-all duration-200 hover:bg-gold-400/10 active:scale-95"
        >
          View Product <ArrowRight size={11} />
        </Link>
        <button
          onClick={handleAdd}
          className={`flex flex-1 items-center justify-center gap-1.5 py-2 text-[10px] font-medium uppercase tracking-[0.15em] transition-all duration-200 active:scale-95 ${
            added
              ? 'bg-emerald-500 text-ink-950'
              : 'bg-gold-400 text-ink-950 hover:bg-gold-300'
          }`}
        >
          {added ? (
            <>
              <Check size={12} /> Added
            </>
          ) : (
            <>
              <ShoppingBag size={11} /> Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
