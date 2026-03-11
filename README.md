# Arnham Markac Designs Portfolio

A modern, accessible portfolio site built with Next.js, Sanity CMS, and Tailwind CSS.

## Features

- ✅ **Dynamic CMS** - Manage projects through Sanity Studio
- ✅ **Password-protected NDA projects** - Secure access for confidential work
- ✅ **Accessibility toggle** - Text size, contrast, and reduced motion controls
- ✅ **SEO-friendly** - Static generation with proper meta tags
- ✅ **Fast & modern** - Built on Next.js 14 with App Router

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.local.example` to `.env.local`
   - Add your Sanity Project ID (get it from https://www.sanity.io/manage)

3. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

4. **Run Sanity Studio (optional):**
   ```bash
   npm run sanity dev
   ```
   Open [http://localhost:3333](http://localhost:3333) to manage content

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── work/              # Work index & case studies
│   ├── about/             # About page
│   └── private/           # Password-protected NDA projects
├── components/             # React components
│   ├── nav.tsx            # Navigation
│   └── a11y-toggle.tsx    # Accessibility controls
├── sanity/                # Sanity CMS configuration
│   ├── schema/            # Content schemas
│   └── lib/               # Sanity utilities
├── lib/                   # App utilities
└── types/                 # TypeScript types
```

## Content Management

Projects are managed through Sanity CMS. Each project includes:

- Basic info (name, year, role, client)
- Rich text sections (overview, problem, approach, solution, outcomes)
- Image galleries
- Tags for filtering
- NDA flag for password protection

## Accessibility

The site includes:

- Semantic HTML
- Keyboard navigation support
- Screen reader friendly
- Customizable text size, contrast, and motion preferences
- WCAG AA compliant color contrast

## License

Private project - All rights reserved
