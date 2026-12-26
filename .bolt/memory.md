# Project memory

## Product intent & audience

- Demo luxury perfume e-commerce frontend inspired by blabliblulife.com; brand name in use: "Blabli & Blu Parfums".
- Explicitly demo-only: no backend, database, auth, payments, or real AI. Cart/checkout are simulated; checkout shows confirmation without payment.
- Audience: Indian customers — all prices in INR (₹3,299–₹7,999 range); Hindi/Hinglish keyword support expected.
- Scope priority: visual polish > working shopping interactions > usable Scent AI > realistic sample products. Avoid advanced features.

## Brand personality & voice

- Premium, refined, warm luxury tone; concise and elegant copy.
- Brand is approachable-luxury (not stuffy); includes storytelling elements (brand story section, "Scent of the Season" spotlight).

## Visual design & UX direction

- Theme: black and gold, clean minimalistic luxury; elegant serif for display/brand text.
- Signature elements: full-screen hero, gold floating chat button (bottom right), category tiles (Men/Women/Unisex), discount badges, free-shipping progress bar in cart.
- Interactions: subtle fade/scale animations, hover effects, typing animation in chatbot.
- Layout: fully responsive; mobile hamburger menu; lucide-react icons only.
- Product imagery: real stock photos (no generated images).

## Decisions, constraints & rationale

- Stack: React + Vite + JavaScript (adapted from a TS starter), Tailwind, React Router DOM, lucide-react; no extra UI packages.
- Cart persisted in localStorage (survives reloads) — deliberate choice over available database; flagged as natural next step for saved orders.
- Catalogue: 14 realistic sample perfumes with fragrance note pyramids (top/heart/base), ratings, gender categories, discount pricing. Stored as a shared data module used by shop, detail pages, search, and chatbot.
- Scent AI: rule-based guided interview (recipient → scent personality → occasion → budget) via tappable options; matches against catalogue with bilingual (English + Hindi/Hinglish) keyword matching; returns 3 recommendations as in-chat product cards with View Product / Add to Cart actions; restart quiz button; note-based search (e.g. "oud", "rose").
- Pages: Home, Shop (search + category tabs + price/rating sort), Product Detail (gallery, notes, quantity picker, similar items), Cart, demo Checkout (address validation, confirmation).
- Path alias `@/` for imports.

## Open questions & assumptions

- Real checkout/backend/database could enable saved orders or an admin sales view — potential future ask.
- Hindi matching currently Hinglish keyword-based; deeper NLP is out of scope.
- Stock photo URLs are external; reliability/licensing for production use unverified.