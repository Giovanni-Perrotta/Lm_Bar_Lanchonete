# Project memory

## Product intent & audience

- Digital menu (QR-code at tables) for LM Bar Lanchonete, a traditional Brazilian home-style food restaurant ("comida caseira").
- Consultation only: no cart, ordering, payments, WhatsApp, login, or admin panel.
- Runs on GitHub Pages (static hosting); no backend/DB/paid services.
- Core audience: dine-in customers scanning a QR code on mobile.

## Brand personality & voice

- Warm, elegant, traditional-gastronomic tone; language is Portuguese (pt-BR).
- Slogan: "Junte-se a nós nesse novo sabor."
- Prices in BRL formatted as "R$ X,XX".

## Visual design & UX direction

- Palette: primary yellow #FACC15, secondary black #181818, complementary white and cream #FFF9ED.
- Mobile-first, responsive across phone/tablet/desktop; fast loading; minimal decorative elements.
- Fixed category nav bar (Pratos tradicionais, Especial da casa, Especiais da semana, Cervejas, Refrigerantes, Águas e sucos) with scroll-spy active highlighting and smooth scrolling.
- Dish cards: standardized photo ratio, name, description, prominent price. Drinks use compact list rows instead of cards.
- "Especial da casa" (Contrafilé) gets a full-width dedicated row — not squeezed into the dish grid — with gold frame and recommendation badge; ensures no content clipping on small screens.
- Weekly specials show availability-day badges: Galinha Caipira c/ Pirão (segunda, molho especial), Rabada (terça), Feijoada (quarta e sábado).
- Header shows name, slogan, and a reserved circular placeholder for the restaurant's real logo; gastronomic hero photo background.
- Footer: restaurant name, "Obrigado pela preferência!", plus a discreet "demo version" notice.
- Lucide React icons only; Tailwind CSS for styling.

## Decisions, constraints & rationale

- All menu content (items, prices, descriptions, categories, image URLs) centralized in `src/data/menu.ts` for easy future edits and photo swaps to real restaurant photos.
- Components separated under `@/components`; imports use the `@/` alias.
- Never invent address, phone, hours, or other commercial info — leave them out entirely.
- No extra packages beyond lucide-react unless required; Vite + React + TypeScript + Tailwind.
- All traditional dishes and the house special are R$ 25,00 (initial price).
- Special-dish cards must not share the standard grid layout — keep them full-width to avoid overflow/clipping.
- Build verified clean before delivery; deployable to GitHub Pages as-is.

## Open questions & assumptions

- Real logo, real food photography, and GitHub Pages URL not yet provided — structure is prepared for drop-in replacement.
- Prices are "initial" values; may change later via menu.ts updates.
- Exact deployment setup (base path config for GitHub Pages) may need confirmation when publishing.
- Price for Galinha Caipira not specified by user; verify it matches other R$ 25,00 items.