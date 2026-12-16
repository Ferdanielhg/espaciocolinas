# Espacio Colinas · Design

Direction chosen by the owner on 2026-12-15: **A · Cerro y sol** (impeccable roll, seed:f1ccab1b450306a8), built with the /awwwards skill.

## Brief

- Subject: Espacio Colinas, a barbershop in Colinas del Norte, Ciudad Juárez.
- Audience: men from the neighbourhood, mostly on a phone (PRODUCT.md).
- Job: turn a visit into a WhatsApp booking or a walk-in. Price, hours and place within two screens.
- Language: Spanish (es-MX). Stack: the existing static HTML/CSS/JS site on Vercel, plus GSAP 3.15 (ScrollTrigger, SplitText) and Lenis 1.3 vendored in `js/vendor/`. No build step, so Vercel keeps serving the folder as is.
- Theatre scaled to a local shop: no loader, no WebGL. The craft goes into type, the landscape layers and one signature.

## Concept card

```
Idea:        The shop's day is the sun's day over the Juárez hills: it rises at 10:00, sets at 19:00.
Metaphor:    The view from Colinas del Norte: layered ridges, a desert sun, adobe light.
Signature:   The real-time sun. The logo's sun sits on its arc at the actual hour in Juárez,
             rises from behind the ridges on load, and sets behind them as the page scrolls
             to the footer, where it is night and the shop says when it opens again.
Emotion:     Warm, calm, local. "This is my barber, right here."
Motion verb: Rise and set. Things enter by rising from behind a horizon (masked lines,
             fills that rise from the bottom edge) and leave by sinking.
Screenshot:  The hero: the shop photo, the sun hanging over three flat ridges, and
             "Barbería en Colinas del Norte" set on the sand of the nearest hill.
```

Concepts weighed (impeccable roll + /awwwards Phase 1): Cerro y sol (place, chosen by the owner), Rótulo (the hand-painted price wall, culture), Cartel de función (boxing poster, formal system). Anchor of the chosen one: the shop is literally in Colinas (hills) del Norte and its logo is a sun.

## Art direction

### Palette: three states of one day (the driver switches them per section)

| Role | Día (hero, precios) | Tarde (el lugar) | Noche (footer, 404) |
|---|---|---|---|
| ground `--c-bg` | `#F1E7D8` adobe sand | `#E3A46E` late sun | `#1C1613` night over the hill |
| ink `--c-fg` | `#2A211C` cerro | `#2A1A12` | `#F1E7D8` |
| muted `--c-muted` | `#5C4B40` | `#4A2E22` | `#CDBBA6` |
| accent `--c-accent` | `#A9481F` sol de tarde | `#2A1A12` (ink takes the action) | `#E8925E` |
| on accent | `#FFFFFF` | `#F6E9D8` | `#1C1613` |
| ridges | `#D2AE84` far, `#B9814F` middle, ground near | | `#2A211C` silhouette |

Why not the "cream + terracotta serif" AI default: the sand is only the morning. The ground moves to a full late-sun field and then to night as the visitor scrolls, all text follows one set of variables on `<html>`, and every state was chosen for AA contrast on its own.

### Type

- Display: **Young Serif** 400 (Google, self-hosted). Old-style warmth that sits beside the logo's classical caps. Tracking -0.02em at 64px+, -0.03em at 120px+; leading 0.95 to 1.02.
- Text and UI: **Schibsted Grotesk** 400 to 700 variable (Google, self-hosted). Body 17/1.55, UI 15/1.3, labels 13/1.3 weight 600.
- Figures: tabular in prices and hours.

### Grid, rhythm, shape

- 12 columns, gutter `clamp(16px, 1.6vw + 10px, 40px)`, outer margin = gutter × 2 on desktop, 20px on phones.
- Strong lines: column 1 (headings, rows), column 8 (status, details).
- Rhythm: hero one screen (100svh), precios airy, el lugar full poster + tight details, footer full viewport.
- Radius: 0 everywhere. Hairlines at 16% ink.

### Motion language

- Eases: `expo.out` for entrances, `expo.inOut` for state changes, `power3.out` for UI feedback. One family.
- Durations: hover 0.35 to 0.5s, line reveals 1.1s stagger 0.08, image clip 1.4s, sky change 0.9s.
- Treatments (one per role):
  - Primary buttons: a fill that rises from the bottom edge, label rolls up.
  - Service rows (index list): the sun band rises behind the row, name slides 16px, the arrow travels. (A cursor follower was tried and cut in the "remove one accessory" pass: the band already says it.)
  - Nav links: underline draws from the left. Inline links: underline at rest, rises on hover.
  - Photos: revealed by a horizon wipe (clip from the bottom), drift inside their frame on scroll.
- Idle: the sun's rays turn slowly (one turn every 3 minutes) and the ridges breathe a few pixels with the pointer. Off under reduced motion.
- Reduced motion: native scroll, no scrub, no splits, sun shown in place, every text visible.

### Composition plan

```
HERO (one screen, 100svh)        PRECIOS (index list)
┌ logo ───────────── Precios  Cómo llegar [Agendar]┐  ┌ Precios (display)        Elige un servicio ┐
│  shop photo, full bleed          ☀ (real hour)   │  │ Corte Fade ......................... $220 │
│ ~~~~~~ far ridge ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~  │  │ Corte de Barba ..................... $170 │
│ ~~~~~~~~ middle ridge ~~~~~~~~~~~~~~~~~~~~~~~~~~  │  │ Corte Regular ...................... $100 │
│ BARBERÍA EN COLINAS DEL NORTE   status: abierto   │  │ Delineado Ceja ...................... $40 │
│ prices line · [Agendar por WhatsApp]  hours       │  │ pago · sin cita si hay silla libre       │
└──────────────── ridges rise, sun sets on scroll ─┘  └───────────────────────────────────────────┘

EL LUGAR (tarde: poster + gallery wall + details)  FOOTER (noche: finale)
┌ Cómo llegar                                      ┐  ┌ ~~~~ dark ridge, the sun sinks behind ~~~~ ┐
│ CHEMIZO 10153,                                   │  │ Agenda tu corte (mega, links WhatsApp)    │
│ COLINAS DEL NORTE   (words light up on scroll)   │  │ status · address · hours · phone · nav    │
│ [photo 7 cols, drift]   dirección / horario /    │  │ logo                              © 2026  │
│ [2 portraits offset]    contacto / llegando      │  └───────────────────────────────────────────┘
└──────────────────────────────────────────────────┘
```

Phones: hero one screen with a portrait crop of the photo (hero-m.jpg), the open/closed line first, ridges and h1 under it, full-width button; rows stack price under name; poster address at 15vw; a bottom booking bar appears after the hero button leaves the screen and hides over the footer.

### Genericness test (what changed)

- A generic model lands on a dark barbershop with gold serif and a price grid. Here the identity is the local landscape and a sun that tells the real hour.
- A static cream editorial page was replaced by a ground that moves through the day.
- Service cards became an index list that books on tap.

## Decisions

- No loader and no WebGL: a neighbourhood shop earns craft, not spectacle.
- No inner page beyond the one-pager and a designed 404 (`404.html`): the shop has one job.
- The real-time sun uses `America/Ciudad_Juarez` (falls back to `America/Denver`, same offset).

## Build notes (from QA)

- The hero is not pinned. A pinned 180svh stage left a dead screen of ground under the copy. Now the page scrolls normally: the photo (the sky) lags behind at 0.42 of the scroll, the far ridge at half of that, and the sun slides along its arc toward the right and drops behind the far ridge. One driver (`sunState` in js/site.js) feeds all of it.
- The sun stays between 10% and 90% of its arc, so the first frame always shows it, even before opening time or after closing.
- The hero intro (title rising behind the ground, lede and buttons, ridges and photo settling) is pure CSS, so it plays on first paint. The motion scripts load after the hero photo has been painted. Before the driver runs, the sun sits behind the ground, so its late reveal doesn't count as the LCP.
- The header is a fixed paper-colored strip, because the logo is too faint over the tarde sky.

## Revision 2026-12-16 (owner feedback)

- Type: titles in **Sorts Mill Goudy** (the logo's face, "Goudy" in the brand kit), subtitles, labels, prices, nav and buttons in **Yanone Kaffeesatz** (uppercase and tracked for labels and buttons), text in Schibsted Grotesk. Young Serif is gone.
- Header and footer carry a typed wordmark instead of the logo image: the sun emblem plus "ESPACIO COLINAS" in Goudy capitals and "BARBERÍA" in spaced Yanone. On hover the emblem turns 60°.
- Hero photo: replaced on 2026-12-16 by the owner's own photo of the room (see revision d). The CC0 stand-in is gone.
- Real sky: three tints over the photo (day blue, golden hour, dusk) cross-faded by the sun's height `sin(f·π)`, and a glow that travels with the sun (white at noon, wide orange near the hills). Scrolling the hero sets the sun, so the sky turns gold, then dusk. `?hora=HH:MM` previews any time of day.

## Revision 2026-12-16 b (content pass)

- Each fact lives once: prices only in Precios; full hours and phone only in Cómo llegar (the hero keeps the live status line); address is the Cómo llegar poster plus one footer line. Footer columns removed.
- New order and sky: Inicio (día) · Precios (día) · Cortes (día) · Quién te corta (día) · El lugar (tarde) · Cómo llegar (tarde) · Cierre (noche).
- El lugar is a window-frame mosaic: one wide pane (11:10, cropped right to hide the boxes) and two tall panes, equal mullions on a noche mat. Parallax 0.04 inside a 1.1 scale, so no edge shows.
- Photo slots (`.slot[data-placeholder]`): dark panel, sun mark, the shot to take written on it. Six cuts, two barber portraits, the shopfront. Replace each with an <img> when the owner's photos arrive.

## Revision 2026-12-16 c (SEO pass, header)

- Header wordmark is the name alone (sun + ESPACIO COLINAS, larger); the full lockup with BARBERÍA stays in the footer and the 404. Phone sizes tuned so the nav keeps its margin down to 320px.
- JSON-LD is an @graph: WebSite + BarberShop (@id, description, images, areaServed, ReserveAction to WhatsApp, offers with descriptions, sameAs to the Google Business Profile kgmid /g/11zcw95fxj). The old geo (31.6904, -106.4245) pointed at Blvd. Teófilo Borunda, Pradera Dorada, so it was removed; add it back only from the pin of the real Business Profile.
- Hero lede names Ciudad Juárez. It is the phone LCP element, so it no longer fades in: it is painted on the first frame and only drifts 14px (LCP 1.3 s throttled).

## Revision 2026-12-16 d (owner photos)

- All photographs are the shop's own (originals in assets/newfotosv1, web exports stripped of metadata).
- Hero: "Lugar 1.jpeg" (the row of chairs, sharper than the first pick) cropped from 28% down, so stations and chairs fill the band above the ridges; a dusk veil (::after, 55% to 10%) keeps the sun and glow readable over the bright ceiling. Phone crop centred on the second station and chair.
- Cortes: four 4:5 photos of the owner (fade, beard, razor, facial) in a 4-column grid (2 on tablet and phone). Photos of minors removed until a parent's written consent exists. Six photos would leave a gap in 4 columns: use 4 or 8.
- El lugar mosaic: the wide top-down room shot (75F437BA, 3:2) so it never repeats the hero angle, + jar detail + chair, ratios 6:3:3. All three have the blue window and wall cast neutralised to warm gray (pixel pass in the export: where blue exceeds red, blend toward luminance x 1.03/1/0.95).
- Cómo llegar shows the shopfront with the service banner. Barberos is commented out until portraits and names arrive.
- Social: Instagram and Facebook in the footer (rel="me") and in JSON-LD sameAs.
- Maps: links use the owner's maps.app.goo.gl link; JSON-LD has the real pin (31.6202604, -106.4653261) and cid 6385333927133594714.
- og.jpg re-rendered from the page at 18:10 with the new hero.
