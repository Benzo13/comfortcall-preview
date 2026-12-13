# Pro patterns for the scroll demo

Research date: 2026-12-12. Sites studied: One Hour Heating & Air, Service Experts, ARS/Rescue Rooter, Reliance Home Comfort and Enercare, plus HVAC website roundups from agencies and software vendors (Hook Agency, Field Promax, Jobber, ServiceTitan, WebFX). The goal was to copy patterns. Their content and branding were not used.

**Hard rule for every change below:** no invented numbers, reviews, badges, years, prices or guarantees. Anything specific to the company goes in a `[[PLACEHOLDER]]` that the real company fills in. If they can't fill it, the element is hidden and not faked. Add each placeholder to `personalize.js` as a new `data-brand` key so per-prospect previews still work.

## What the big sites have in common

- **Hero:** a plain-language promise, a phone button, one primary action (Book / zip or postal code) and a star rating, all on the first screen. One Hour, ARS and Enercare all put the phone number in the hero. Enercare leads with an offer.
- **Phone:** it appears in the header on every site, again in the hero and in a closing CTA. Enercare adds a sticky "Call now" bar.
- **Trust stack:** review rating and count, a named guarantee, licensed/insured wording, years in business or a "since" date, 24/7 or 7-day availability. Canadian sites also show licence and WSIB/BBB details, often in the footer.
- **Offers:** dated cards with a price or saving, fine print and an expiry date. Financing is shown as a monthly amount with "subject to approval" terms. Maintenance or membership plans get their own block.
- **Booking:** a short form (name, phone, what's wrong) or a single "Book online" button, with the phone as the fallback. The big brands add a preferred time window (morning / afternoon / evening). Reliance runs a 4-step wizard, but that suits a national brand, not a small shop.
- **Section order:** Hero, trust/reviews, services, offer, why us/guarantee, reviews, service area, form/closing CTA, footer with phone, address and licence.
- **Copy:** short benefit headlines that state the service and the city. No "Welcome to…". Buttons say exactly what happens next.

## The 8 changes, ranked

### 1. Make the hero say what, where and how fast, with a trust line under the buttons
**Where:** `.chapter--hero` (the only text left over the scroll once the captions come out).
- Keep "Follow the heat through your house." but shrink it to a small eyebrow line. Make the H1 plain: `Furnace repair and tune-ups in [[CITY]].` The current lede already covers "one call books it".
- Directly under the two buttons, add one small trust row: `★ [[RATING]] from [[REVIEW_COUNT]] Google reviews · Licensed & insured · TSSA-registered [[TSSA_NO]]`. Link the rating to the company's Google profile. Each item renders only when its placeholder is filled.
- Why: every big site shows the service, the area and proof on the first screen. On the first frame of a cinematic intro a visitor can't tell what the business does, and the motion can't carry that message once the captions are gone.

### 2. Put the phone number in the header, always visible, with hours
**Where:** `.nav__inner`, between the links and "Book a visit"; also `.dock__call`.
- Desktop: show the full number as a tap-to-call link (`data-tel` + `data-brand="phone"`) with a small `[[HOURS]]` line under it, for example "24/7" only if that's true.
- Mobile: the nav links hide. Keep a phone icon and number in the header next to "Book a visit". Change the dock label from "Call" to "Call [[phone]]" or "Call now" so the number is never more than one glance away.
- Why: the phone is in the header on every site studied. Field Promax's test: a stranger should find the number within 4 seconds.

### 3. Add a trust strip right where the scroll journey ends
**Where:** a new thin section between `.journey` and `.fix`, the first thing visitors see when the motion stops.
- 3-4 slots, icon plus short text: `[[RATING]] ★ on Google ([[REVIEW_COUNT]])` · `Licensed & insured, TSSA [[TSSA_NO]]` · `Serving [[CITY]] since [[YEAR]]` · `[[GUARANTEE_SHORT]]` (for example "Work guaranteed for [[N]] months").
- Hide any slot the company can't back up. Never show a badge (NATE, BBB, a manufacturer dealer logo) unless they actually hold it and provide the artwork.

### 4. Turn the tune-up section into a real offer card, and add financing only if it exists
**Where:** `.tuneup` (it already has a strong checklist).
- Add a price block above the checklist: `Furnace tune-up [[TUNEUP_PRICE]]`, a `Valid until [[OFFER_END]]` line and a short `[[OFFER_TERMS]]` fine print. Button: "Book this tune-up". This copies the dated offer cards on Service Experts and Enercare.
- Below it, one optional financing line: `Replacing a furnace? Payments from [[FIN_MONTHLY]]/mo with [[FIN_PARTNER]], OAC.` If the company has no financing, delete the line.
- Optional, if they sell one: a one-line maintenance plan teaser ("[[PLAN_NAME]]: yearly tune-up + [[PLAN_PERKS]]").
- No fake urgency and no countdown timers. An expiry date only goes in if the offer really ends then.

### 5. Add a reviews section built from real reviews only
**Where:** a new section between `.signs` and `.area`.
- Use 3 review cards, each quoting a real Google review word for word: first name plus last initial, month/year, stars, and a "Read on Google" link to the profile. Add a "See all [[REVIEW_COUNT]] reviews" link.
- Ship with empty `[[REVIEW_1..3]]` slots and keep the section hidden until they're filled. A demo must never show invented testimonials.
- Why: every major site has a review carousel or block. BrightLocal (2024) reports 92% of consumers read local reviews first.

### 6. Make the booking form a little smarter without making it longer
**Where:** `.book__form` and `.book__intro`.
- Keep the core as is: issue chips, name, phone. The 3-field form is already best practice.
- Add one optional row of time chips: `Morning / Afternoon / Evening`, the way One Hour does it. Add an optional `Postal code or area` field so the company can confirm the area on the callback.
- When "No heat" is picked, show an inline line: "No heat right now? Calling is faster: [[phone]]."
- Above the submit button, add a callback promise: `We call back within [[CALLBACK_TIME]] during [[HOURS]].` Leave it out if they won't commit to a time.
- Under the button, add a consent line: "We only use this to call you back about your visit." Repeat the small trust row from change 1 beside the form.

### 7. Reorder sections and add a "how a visit works / our promises" block
**Where:** the order of `<main>`. New block goes after the services line.
- New order: Journey (hero) → Trust strip → What we fix → Tune-up offer → Signs to call → How a visit works → Reviews → Where we go → Book → Footer.
- "How a visit works" gets 3-4 short steps or promises, each filled by the company: `You get a price before we start` · `Arrival window: [[WINDOW]], we text when we're on the way` · `We clean up after` · `[[GUARANTEE_TERMS]]`. Include only the ones they actually do.
- Why: One Hour, ARS and Service Experts all put a named-promise block mid-page. Reviews and the form go last, right before the person acts.

### 8. Build out the footer as the legal and local trust block, and add schema
**Where:** `.foot` and `<head>`.
- Footer: full business name, `[[ADDRESS]]` (or "Serving [[CITY]]" if they're home-based), `[[HOURS]]`, phone, `TSSA reg. [[TSSA_NO]]`, `[[WSIB / insurance line]]` if provided, a Google profile link, and service areas as text (or links once area pages exist). Enercare and Reliance both show licence and area details here.
- `<head>`: add `HVACBusiness` JSON-LD (name, telephone, areaServed, address, openingHours, url) filled from the same placeholders. Leave out `aggregateRating` until real numbers exist.
- Keep the existing "you smell gas" safety card exactly as it is. It's honest and on par with the big brands.

## Already done well (keep)
- Floating Call/Book dock on mobile (Enercare-style sticky bar).
- Tap-to-call links everywhere via `data-tel`.
- Plain, 6th-grade copy in "Signs" and the checklist.
- Short form with issue chips that service links pre-fill.

## Sources
- https://www.onehourheatandair.com/
- https://www.serviceexperts.com/
- https://www.ars.com/
- https://www.reliancehomecomfort.com/
- https://www.enercare.ca/
- https://www.fieldpromax.com/blog/top-hvac-websites-for-your-brand
- https://hookagency.com/blog/hvac-websites/
- https://www.getjobber.com/academy/hvac/hvac-website-examples/
- https://www.servicetitan.com/blog/hvac-websites
