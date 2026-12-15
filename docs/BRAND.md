# Momenta brand

Reference for anyone (human or Claude) writing copy or building UI for Momenta. Pairs with `design-tokens.css` for exact values.

## Logic

Graphite and Cobalt. Successful premium agencies mostly run a near-black or soft-white base with one bold accent, and let typography carry the rest. Graphite reads as serious and established; cobalt is the one confident colour, so it reads as energy and trust without looking cheap. Anything that isn't graphite, soft white or cobalt needs a reason.

## Palette

| Token | Hex | Use |
|---|---|---|
| `--momenta-dark` (Graphite) | `#121212` | Primary dark background — hero sections, nav. |
| `--momenta-paper` (Soft white) | `#F2F2F0` | Primary light background, body sections. Not stark white. |
| `--momenta-panel` (Panel) | `#1C1C1E` | Cards/panels sitting on graphite, for subtle depth. |
| `--momenta-cobalt` (Cobalt) | `#3355FF` | CTA fills, progress bars, solid accents, the logo chevron. White text on it. |
| `--momenta-cobalt-light` (Light cobalt) | `#7B93FF` | Accent text, icons and stat numbers on graphite or panel. |
| `--momenta-cobalt-deep` (Deep cobalt) | `#2442E0` | CTA hover. |
| `--momenta-grey` (Grey) | `#6B7280` | Borders, rules, muted labels. |

Rule of thumb: one cobalt moment doing the work per section.

## Contrast rules (measured, not guessed)

These pages get read on a phone, outdoors, in daylight.

| Pair | Ratio | Rule |
|---|---|---|
| Soft white on graphite | 16.7:1 | Unrestricted. |
| Light cobalt on graphite | 6.65:1 | Passes AA. Use for accent text and stat numbers on dark. |
| Light cobalt on panel | 6.04:1 | Passes AA. |
| White on cobalt | 5.41:1 | Passes AA. CTA buttons. |
| White on deep cobalt | 7.17:1 | Passes AA. CTA hover. |
| Cobalt on soft white | 4.82:1 | Passes AA. Accent text on light sections. |
| Cobalt on graphite | 3.46:1 | Fails AA for small text. Fills, bars and marks only. |
| Grey on soft white | 4.31:1 | Fails AA. |
| Grey on graphite | 3.88:1 | Fails AA. |
| Grey on panel | 3.52:1 | Fails AA. |

So:

**Grey is a borders-and-rules token, not a text token.** For secondary and muted text use the foreground colour at reduced opacity instead — `text-dark/70` on soft white, `text-paper/70` on graphite or panel.

**On dark, cobalt text is light cobalt.** Solid cobalt on graphite is a fill or a mark, never small text.

## Typography

**Display / headlines** — Inter Tight, 600/700. Tight, confident and modern; the same face as the logo wordmark, so the page and the mark feel like one brand.

**Body / UI** — Inter, 400/500/600. Clean and highly legible on phones.

**Stat numbers** — Inter Tight 700, used for hard proof numbers ($52k, 68 leads, 400% lift). Don't extend the stat treatment to eyebrows, nav or body copy.

Fallback stacks: `'Inter Tight', sans-serif` / `'Inter', sans-serif`.

## Voice

- Write like a sparkie talks — plain, direct, no marketing jargon.
- Lead with the wound, not the dream. Acknowledge what's already been tried and failed before pitching anything.
- Name their life exactly: Hilux, 6:30am starts, WhatsApp chaos, HiPages frustration.
- Specific numbers, specific local areas, specific job types, specific time frames — always.
- Never say: dominate, leverage, synergy, full-service, transparent, results-driven, premium leads that convert, local experts, Australia's leading.
- Tone: confident but not arrogant, empathetic but not soft, straight-talking but not aggressive.

## Do / don't

**Do** — one cobalt moment doing the work per section, hard numbers in Inter Tight, generous whitespace around the graphite hero.

**Don't** — gradients, drop shadows, glow effects on the cobalt, a second accent colour, small solid-cobalt text on graphite.
