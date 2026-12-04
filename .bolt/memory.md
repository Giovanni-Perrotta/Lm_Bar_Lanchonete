# Project memory

## Product intent & audience

- Digital menu (QR-code at tables) for LM Bar Lanchonete, a traditional Brazilian home-style food restaurant ("comida caseira").
- Consultation only: no cart, ordering, payments, WhatsApp, login, admin, backend, DB, Supabase, or paid services. Static site on GitHub Pages.
- Core audience: dine-in customers scanning a QR code on mobile; mobile experience is the top project priority (support screens from 320px width).

## Brand personality & voice

- Warm, elegant, traditional-gastronomic tone; language is pt-BR.
- Slogan: "Junte-se a nós nesse novo sabor."
- Prices in BRL formatted as "R$ X,XX"; all food dishes provisionally R$ 25,00.

## Visual design & UX direction

- Palette: yellow #FACC15 (protagonist) + complementary #EAB308, black #181818, cream #FFF9ED, white #FFFFFF. Avoid generic-template/delivery-app/admin-panel look.
- Mobile-first: compact cards (photo ratio 16:10), smaller section headers/spacing on phones, minimal scrolling; responsive grid on desktop; legible fonts, prominent prices; no heavy animations.
- Fixed horizontal category nav (Pratos tradicionais, Especial da casa, Especiais da semana, Cervejas, Refrigerantes, Águas e sucos) with side scroll on mobile, scroll-spy highlighting, and no section-title hiding on click. No unwanted horizontal page scroll.
- Header: compact (smaller on mobile), typographic "LM" mark + restaurant name + slogan; visible "logo placeholder" text removed; gastronomic background photo; no invented commercial info.
- Dish cards: photo, name, confirmed accompaniments only, highlighted price, availability-day badge; discreet "Foto ilustrativa" note; images have visual fallback icon on load failure and lazy loading for below-fold.
- "Contrafilé Especial da Casa" gets a full-width gold-framed row with recommendation badge, not in the standard grid (avoids clipping).
- Weekly specials badges: Rabada (terça), Feijoada (quarta e sábado). Galinha Caipira removed entirely (restaurant no longer sells it).
- Fígado listed without preparation details (acebolado/chapa unconfirmed); Strogonoff with arroz + batata frita ou batata palha, meat type unspecified; Coca-Cola KS is "Garrafa de vidro" (not lata).
- Drinks: compact right-aligned price lists, secondary styling for volumes/packaging, no individual big cards.
- Footer: LM visual identity, "Obrigado pela preferência!", discreet demo-version/subject-to-change notice.
- Lucide React icons only; Tailwind CSS; no extra packages (Supabase dependency already removed).

## Decisions, constraints & rationale

- All menu data centralized in `src/data/menu.ts` (names, descriptions, prices, images, categories); no duplication in components; components under `@/components` using the `@/` alias.
- Never invent dishes, ingredients, accompaniments, address, phone, hours, or social media; only add what the user confirms.
- Images: licensed, local-first in `public/images`, optimized (prefer WebP), no references to nonexistent files; discreet placeholder fallback; real restaurant photos/logo to replace later.
- Favicon: local provisional "LM" SVG (yellow/black); Bolt default share image and promotional metadata removed; title "LM Bar Lanchonete | Cardápio Digital", SEO description and Open Graph configured.
- GitHub Pages: repo `Lm_Bar_Lanchonete`; Vite base path `/Lm_Bar_Lanchonete/`; deploy workflow `.github/workflows/deploy.yml` (npm ci, npm run build, publish dist, proper Pages permissions/actions); README.md with dev, publishing, and menu-update instructions.
- Validation before delivery: TypeScript check, lint, and build pass; verify category navigation, image loading, responsiveness, no horizontal scroll, no ordering features added.
- Note: unused array-index bugs risk after item removal — image references were re-checked when Galinha Caipira was deleted.

## Open questions & assumptions

- Real logo, real food photography, and GitHub Pages deployment activation (Settings → Pages → "GitHub Actions") still pending.
- All prices are provisional (R$ 25,00 for dishes; current drink prices kept) — may change via menu.ts.
- Fígado preparation and Strogonoff meat type unconfirmed — described generically until user confirms.
- Favicon/sharing image to be replaced by definitive brand assets later.