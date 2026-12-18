# Meet-N-Eat — notes for Claude

## Design
Nothing built for this project should look AI-made.

- Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.
- Never invent testimonials, logos, user counts or stats.
- No emoji used as icons or labels, no pill badges above headlines, no rows of oversized stats, no coloured side-stripes on cards, no purple gradients.
- Before calling a page done, check it with Design Slop Cop (`npx github:AdrianKrebs/design-slop-cop <url>`, on a live or local preview URL) and fix what it finds. Skip a fix if it would make the page worse; the tool has some false positives.
- Ask Minaxi before installing any skill, package or tool.

## Brand
- Colours ("Loud"): Fuchsia #A8146F, Hot pink #EC2F72, Purple #33307A, Teal #06A3B8, Yellow #DDBB10, Gold #D99A14.
- Purple leads; headlines are one colour (no two-tone headlines); fuchsia for main buttons and small labels; hot pink only as a small accent (too much pink reads romantic). Teal and yellow are never used for text on light backgrounds (too low contrast).
- Fonts: Archivo (bold, slightly condensed) for headings and body; IBM Plex Mono for small labels.
- Meet-N-Eat must never look or sound like a dating app: say "connect" or "pairing", not "match"; no flirty emoji; show casual video calls and food, not cafés and coffee dates.
- Never use the terms "same-gender pairing", "18+" or "not a dating app" in anything members see. Show it through the design and wording instead. (The sign-up age confirmation stays, because it is a legal check.)

## Workflow
- Build and preview locally first. Push to GitHub or the live site only after Minaxi says go ahead.
