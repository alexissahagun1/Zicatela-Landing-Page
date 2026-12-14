# Casa Zii — Project Documentation

## Overview

Marketing site for **Casa Zii** (La Punta, Zicatela) built with Next.js 15 App Router, React 19, Tailwind CSS, and shadcn/ui primitives. Bilingual ES/EN via `LanguageContext`.

## Hero media (2026-09-01)

The homepage hero uses the licensed Ludwig Godefroy press video
(`255_LG_CASA-ZII_H264_HD.mp4` from Dropbox), transcoded locally to
`public/casa-zii-hero-loop.mp4` (~1 MB, 12 s loop, 1280×720, no audio) with
`public/casa-zii-hero-poster.jpg` as the poster. The hero shows video only, with
no title overlay.
Property-page galleries come from the client's Drive folders, in their order,
listed with dimensions in `lib/gallery-photos.ts`.

## Booking

The [Figma button](https://www.figma.com/design/kBV0x5rS10r7LvEpmeDDeu/CASA-ZII--Copia-Reservar-?node-id=4001-15) is mounted once in the root layout. **Reserva tu estancia** / **Book your stay** opens [Casita Homes](https://casitahomes.com/properties/zii) in the same tab. The button and the legacy `/booking` redirect share `BOOKING_URL` in `lib/site.ts`. Casita Homes handles dates, availability, pricing and booking on its own site.

## Spec vs Figma (2026-08-23)

The original page layouts follow the Figma file [CASA ZII — Copy](https://www.figma.com/design/eNHBCVNfWSH0nXswrrvnuS/CASA-ZII--Copy-) at 1920px: Frame 1 `2006:3` home, Frame 2 `2011:90` Casa Campeche, Frame 3 `2011:237` Casa Palmas, Frame 4 `2017:748` FAQs, Frame 5 `2020:851` Términos, Frame 6 `2020:901` Aviso de Privacidad. Files `2lNQfVwXyb9q3PlVs6yhgP` and `JYwQ77v9OOLOlxmlKaTNu7` are older designs. Sizes use `calc(var(--f) * <Figma px>)` (`--f` = 100vw / 1920). Deliberate deviations: header kept at 104px (client request), booking button fixed at the bottom (client request), interactive Google map (approved exception).

| Node | Locked reading |
|------|----------------|
| `69:3` Nav | White 3-zone header. Frame also includes hero (`1308 × 726`). Annotation: fixed, always visible; remove `AnnouncementBar` and mobile strip `131:3`. |
| `156:2` Galería | `836 × 687.5`, tiles `270 × 337.5`, gutters 13 / 12.5. Annotation: unique Instagram hrefs, no recrop. |
| `18:227` Mapa | Visual reference only. The implementation must use one Google Maps overview with the real Casa Palmas and Casa Campeche pins; the supplied destination links remain the source of truth. |
| `29:373` Footer | Figma footer `1280 × 372`: centered Instagram/Casa Zii row, both address blocks at left, FAQs and privacy/terms at right. The floating reservation button remains separate and mounted globally. |
| Addresses | Use the two strings written in the spec. Do not render the old illustrated map, old footer CTA, fake contact information, or old locations/press footer list. |

The six Instagram post URLs are mapped in `app/components/InstagramGallery.tsx`; the two Google Maps URLs are the supplied Casa Palmas and Casa Campeche destinations.

## Navigation, gallery, map (2026-08-23)

Shipped against Figma + spec annotations only:

- Shared `NavigationBar` is fixed, always visible, three-zone desktop layout. `AnnouncementBar` is not rendered on any page.
- Homepage collage is `InstagramGallery` (`156:2` exports). Press still uses `PhotoCollage`.
- `Footer` follows the current Figma footer node `29:373` in both languages; the floating reservation button remains mounted globally outside the footer.
- `MapSection` uses one Google Maps JavaScript map with the two real locations and no route; both supplied destination links remain visible beside it. The Google Cloud project `zicatela` has a granted `250` map-loads-per-day quota, at most `7,750` loads in a 31-day calendar month, and the browser key is restricted to the approved local and Casa Zii domains. This prevents `zicatela` from processing its own 10,001st monthly Dynamic Maps load. It does not guarantee `$0` for billing account `012C70-4D8CB5-F1B87D`: the account is shared with `gen-lang-client-0908147005`, whose Maps JavaScript daily quota was unlimited when verified on 2026-08-24. Google aggregates monthly usage across projects linked to the billing account, and multiple Maps-related billing accounts are prohibited, so the compliant remaining control is to hard-cap aggregate usage for every Maps project and billable SKU on the existing account. Metrics from 2026-08-01 through 2026-08-24 showed zero requests in both projects, but that does not guarantee future usage. Budgets and alerts are not hard caps. Maps Embed remains free but does not meet the approved two-custom-pin design without Google My Maps, so Maps JavaScript is retained. See Google's [billing-account policy](https://developers.google.com/maps/billing-account-violation), [usage aggregation rules](https://developers.google.com/maps/billing-and-pricing/pay-as-you-go), and [billing overview](https://developers.google.com/maps/billing-and-pricing/billing-overview).
- `LazyGoogleMap` owns the activation panel and click/loading/error UI. Only after a visitor presses `Ver mapa interactivo` does it dynamically import `GoogleMapsRuntime`, which owns the singleton Google loader, auth readiness, and creation of one map with two markers. No Google script or map request occurs on page load, hydration, scrolling, or viewport intersection. The runtime requests no optional Places, Geocoding, Routes, Static Maps, or Street View services or libraries.
- Gallery tiles use the six exact Instagram post URLs matched to the Figma exports; they do not fall back to the profile.

## Newsletter with Brevo (2026-09-21)

Figma node `2053:712` (Promociones) is rendered by `NewsletterForm` between the map and the footer on the homepage. Brevo is the campaign portal so the team manages contacts, lists, templates and campaigns without editing the site; the site only exposes `POST /api/newsletter` and the API key never reaches the browser.

1. In Brevo, create a contact list for Casa Zii and note its numeric list ID.
2. Create an API key with permission to create contacts.
3. Add these server-side variables to `.env.local` and to Vercel:

```text
BREVO_API_KEY=<server-only-brevo-api-key>
BREVO_LIST_ID=<numeric-brevo-list-id>
```

The form requires explicit consent and sends only the email to that list. Until the variables exist the route answers `503 not_configured` and the form shows a "not connected yet" message.
