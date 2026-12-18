# apromée

**Bring Out the Happy in You.**

apromée is a food and quick-service brand built on one idea: enjoying good food is one of life's simple pleasures, and it brings out the happy, expressive side of people. The identity does what the name promises: the o in the wordmark lifts its lid, and a little of the happy comes out.

- **Essence:** Joyful Expression.
- **Personality:** cheerful, welcoming, expressive, playful and dependable. Playful but never childish, contemporary but never cold.
- **Archetypes:** the Innocent first (optimism, warmth, simple pleasures), the Jester second (humour, spontaneity).

This is version 2 of the identity: the Concept 03 "Bring It Out" logo refined into custom lettering, with the full system around it. The presentation boards (logo, colour, type, graphics, photography and every application) are on the design canvas.

## 1. Logo

The logo is the lowercase wordmark **apromée**, drawn as custom lettering on an Outfit Bold base. The name is always lowercase, with the acute accent on the é.

What makes it ours:

- **The open o.** Drawn to the x-height at the stems' weight; its top quarter lifts off as a Tangerine **lid**, tilted 14°, into the ascender space.
- **One round-capped stroke.** The r's shoulder is a single arc ending in a round cap that dips slightly, like the lid.
- **The accent is a small lid.** The é carries the lid itself at 62% scale, at the same tilt. The lid and the accent are always the same colour.
- **Compact rhythm.** A shortened p descender and hand-set spacing between every pair.

**The symbol** is the open o with its lid: a complete mark for app icons, avatars, cup seals, uniforms and patterns.

| Version | File (in `assets/Logos/`) | Use it for |
| --- | --- | --- |
| Primary wordmark | `apromee-wordmark-primary.svg` | Default. Deep Green letters, Tangerine lid and accent, on Sunshine, Cream, Off-white or white. |
| Reversed | `apromee-wordmark-reversed.svg` | On Deep Green: Sunshine letters, Tangerine lid and accent. |
| One colour | `apromee-wordmark-green.svg`, `-black.svg`, `-white.svg` | Single-ink print, embossing, receipts, over photography (white). |
| Small wordmark | `apromee-wordmark-small-primary.svg` | Under 120 px wide (30 mm): same letters, opened spacing. Never under 80 px (20 mm). |
| With tagline | `apromee-lockup-tagline-primary.svg` | Packaging fronts, campaign sign-offs. |
| Horizontal | `apromee-lockup-horizontal-primary.svg` | Wide spaces: fascias, web headers, footers. |
| Stacked | `apromee-lockup-stacked-primary.svg` | Square and tall spaces: blade signs, cups, square posts. |
| Symbol | `apromee-symbol-primary.svg` (+ reversed, black, white) | Icons, avatars, seals, stickers, patterns. |
| Small symbol | `apromee-symbol-small-primary.svg`, `assets/App icons/apromee-favicon.svg` | 16–48 px: heavier ring, wider lid gap. |

Every colour version of every arrangement is in the logo file pack (outlined SVG and PNG).

**Rules**

- **Clear space:** one lid's height empty on every side.
- **The lid always floats.** Never let it touch or close the o; never change its tilt; never colour the lid and the accent differently.
- **Don't** stretch, rotate or add shadows, outlines or gradients; don't place the logo on Tangerine or on a busy part of a photo; never retype the name in a font and call it the logo.
- **Motion:** in animation the o draws itself, the lid pops, and the é becomes a face whose accent raises like an eyebrow and winks (`assets/Motion/`). Play it once, never on a loop. The face exists only in motion.

## 2. Colour

Five brand colours in a clear order of play.

| Role | Colour | Hex | What it does | Share |
| --- | --- | --- | --- | --- |
| Primary | Sunshine Yellow `sunshine` | #F7C948 | Happiness and optimism. The biggest fields: boxes, cups, fascias, social. | ~38% |
| Secondary | Deep Green `deep-green` | #3D664C | Grounding. Logo letters, headlines, uniforms, frames, the dark ground. | ~24% |
| Accent | Tangerine `tangerine` | #F27A45 | Emphasis. The lid, the accent, one graphic spark per layout. | ~8% |
| Neutral | Warm Cream `cream` | #F6E8C9 | Packaging paper, cards, quiet panels. | ~18% |
| Neutral | Off-white `off-white` | #FFF9ED | Pages and breathing room. | ~12% |

Supporting tones: `deep-green-ink` #263E35 for body text, `tangerine-deep` #B4472A when Tangerine has to be text, `muted` #4A5D55 for secondary text, `line` #E6DCC6 for hairlines.

**Light and dark.** The tokens have two themes. Light: Off-white ground, white surfaces, Deep Green ink, Deep Green actions. Dark: Deep Green ground, deep-green-ink surfaces, Off-white text, Sunshine actions. Sunshine and Tangerine stay the same in both. Use the semantic tokens (`bg`, `surface`, `ink`, `ink-muted`, `action`, `on-action`, `brand`, `spark`) so a layout works in either.

**Contrast rules**

- Small text on `sunshine` is `deep-green-ink` (7.3:1). `deep-green` on Sunshine (4.2:1) is for the logo and headlines of 24 px and up.
- `deep-green` or `deep-green-ink` on Cream, Off-white or white: any size.
- `off-white` on Deep Green: any size (6.2:1). `sunshine` on Deep Green (4.2:1): logo and large headlines only.
- `tangerine` is never text on a light ground (2.6:1); use `tangerine-deep` for labels, links and prices (5.2:1 on Off-white).
- Never white text on Sunshine.

**By application:** packaging is Sunshine-led; menus are Off-white with Deep Green headings; signage is Sunshine and Deep Green, readable from across the street; screens are Off-white with Sunshine actions. Match print colours on a press proof for each material.

## 3. Typography

A three-part system, nothing else.

- **Outfit** (display): headlines, promotions and prominent messages. Medium 500, SemiBold 600 and Bold 700. Sentence case, tight tracking (−0.01 to −0.035em).
- **DM Sans** (text): body copy, menus, descriptions, prices, nutrition, packaging details and interfaces. Regular 400, Medium 500 and Bold 700. Prices in Bold.
- **The wordmark** is custom lettering, never typed. In running text, write the name in lowercase in the sentence's own font: "Order at apromée today."

Both fonts are open-source (SIL Open Font License, `assets/Licences/`) and included as variable fonts in `fonts/`. The scale in the tokens: `display-xl` 72, `display-l` 52, `headline` 36, `title` 24, `promo` 20 (Outfit); `body-l` 18, `body` 16, `price` 20, `label` 13 in capitals with 0.14em tracking, `small-print` 12 (DM Sans). In print, nothing under 7 pt.

## 4. Graphic language

Every supporting shape comes out of the logo, with round ends and flat colour:

- **Open o:** the symbol, as a stamp or a pattern unit.
- **Lid:** a single Tangerine arc that marks something new, tops a word or opens a section.
- **Half-moon:** a lid filled in, for stickers, backgrounds, buns and bowls.
- **Pill:** buttons, tags, price flags, dividers.
- **Dots:** confetti in small doses.

**Patterns** (`assets/Patterns/`): **Lids** (the hero pattern, on Sunshine) for wrappers, bags, liners and social backgrounds; **Open rings** (on Deep Green) for sleeves, uniforms and walls; **Pop** (on Cream) for launches and celebrations; **Ripple** as a border. Keep text and logos on a solid panel, never directly on a pattern.

**Expressive layouts:** lift one word in a headline and give it the lid; crop the symbol huge off one edge (type never sits on it); stack short words in two colours ("Hot. Fresh. Ready."). One Tangerine spark per layout. No gradients, textures, drop shadows or faces.

## 5. Icons and illustration

**Icons** (`assets/Icons/`): 16 icons on a 24 px grid, 2 px stroke, round caps and joins. The files are drawn in Deep Green #3D664C; recolour to Off-white on Deep Green or deep-green-ink on Sunshine. Never Tangerine for icons people need to read.

**Illustration** (`assets/Illustrations/`): food drawn from the brand shapes (half-moons, pills, rings, dots) in flat brand colours, with the lid hidden in each drawing as steam, a cup lid or a swoosh. No faces, no outlines, no cartoon characters. Use for menus, apps, signage and kids' meals; photography leads elsewhere.

## 6. Photography

Make the food look as good as it tastes: close, warm, real.

- **Close enough to taste:** fill the frame; crumbs, steam, sauce and crisp edges.
- **Natural light:** soft daylight from one side; no flash or hard studio shine.
- **Real and rich:** food as served, real texture; nothing glossed or artificial.
- **Warm places:** Cream paper, green tiles, a sunny wall, warm wood.
- **People, naturally:** hands, sharing, laughs mid-bite; caught, not posed.

Shot list: hero close-up (30–45°), overhead spread, texture macro, hands and sharing, in the restaurant, on the go. Grade warm and true. Photos sit next to solid brand panels; logo and headline go on the panel. Avoid over-styled food, generic stock, heavy filters and busy backgrounds.

## 7. Applications

The design canvas shows each one. In short:

- **Packaging:** Sunshine boxes, cups and cartons; the brand lid appears where things open (the hot cup's lid is Tangerine); patterns cover what needs no words; DM Sans information panels on Cream or white.
- **Restaurant:** Sunshine fascia with the Deep Green wordmark, round blade sign with the small symbol, a band of lids on the glass; one supergraphic per room; Deep Green menu boards with a Sunshine hero screen.
- **Uniforms:** Deep Green aprons and caps with the symbol, Sunshine T-shirts with the small wordmark; embroider in one or two colours.
- **Digital and social:** Off-white screens, Sunshine actions, Deep Green type; posts use one headline, one shape and one action.

## 8. Voice

Conversational and confident, with room for humour. Short sentences. Talk like a friend behind the counter.

- **Do:** "Hot, fresh, ready." · "Hello, hungry." · "Lunch, lifted." · "Ready in 10 minutes." (only when it's true)
- **Don't:** exclamation marks everywhere, puns on every line, baby talk, superlatives you can't prove.
- The tagline is always written **Bring Out the Happy in You.**: title case, with the full stop.

## Components

React components live in `components/bundle.js` as `window.Apromee`: **Logo** (the wordmark or symbol in any version, with a `small` option), **Button**, **Tag** and **MenuCard**. They follow the light and dark themes through the semantic tokens. Each has a preview and guidelines in `components/<Name>/`.

## Status

Version 2. Before trademark filing, have the final lettering checked by a type designer, together with a trademark search. Still to come: dielines for each pack, a commissioned photo shoot, and signage specifications for the first site.
