## Webflow CMS model (recommended)

Goal: make it easy for you to update ~2x/year, keep public case studies public, and gate NDA work with **one global password**.

### Collections

#### 1) Public Projects (Collection)

Use for all public work (your current ~12).

**Required fields**
- Name (plain text)
- Slug (auto)
- **Year** (number)
- **Role title** (plain text) — e.g. “Principal Product Designer”
- **Client / org** (plain text) — e.g. “Service NSW”
- **Summary** (plain text, 1–2 sentences) — used in cards + SEO description
- **Card image** (image)
- **Hero image** (image) (can reuse Card image)
- **Tags** (multi-reference to `Tags`)
- **Case study body** (Rich text)

**Optional (high value)**
- **Featured** (switch)
- **Outcomes (short)** (plain text) — 1–3 bullet outcomes for the Work index
- **Metrics** (Rich text) — keep flexible if metrics vary project to project
- **Gallery** (multi-image) OR repeated “Image + caption” blocks in rich text
- **External link** (URL) (if some work should link out)

**Template page URL**
- `/work/{slug}`

#### 2) NDA Projects (Collection)

Use for private / NDA work (e.g. “NAB Home Ownership”) and any future gated projects.

**Fields**
Same as Public Projects, plus:
- **NDA blurb** (plain text): default to `This work is under NDA – contact me for access.`

**Template page URL**
- `/private/{slug}`

**Access control**
- Password-protect the **NDA Projects template page** using a single shared password (global password).
- Add a “Request access” CTA to email you.

#### 3) Tags (Collection)

Used to filter/label work.

**Fields**
- Name (plain text)
- Slug (auto)

Example tags:
- Accessibility
- Government
- Design systems
- Research
- Mobile
- Service design

### Why two project collections?

Webflow’s built-in password protection applies to an entire page (including a CMS template), not individual CMS items. Two collections keeps the build no-code and easy to maintain.

