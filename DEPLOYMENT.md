# Deployment Guide - Arnham Markac Designs Portfolio

This guide will walk you through deploying your portfolio site to Vercel and setting up Sanity CMS.

## Prerequisites

- ✅ GitHub account created
- ✅ Vercel account created  
- ✅ Sanity account created

---

## Step 1: Set Up Sanity CMS

1. **Create a new Sanity project:**
   - Go to https://www.sanity.io/manage
   - Click "Create project"
   - Name it: `arnham-portfolio` (or your preferred name)
   - Choose a dataset name: `production`
   - Note down your **Project ID** (you'll need this)

2. **Get your Project ID:**
   - In Sanity dashboard, go to your project
   - Go to **Settings** → **API**
   - Copy your **Project ID** (looks like `abc123xyz`)

3. **Create API token (optional, for local Sanity Studio):**
   - In Sanity dashboard → **Settings** → **API** → **Tokens**
   - Click "Add API token"
   - Name: `Local Development`
   - Permissions: **Editor**
   - Copy the token

---

## Step 2: Set Up Environment Variables

1. **Create `.env.local` file:**
   - Copy `.env.local.example` to `.env.local`
   - Fill in your Sanity Project ID:
     ```
     NEXT_PUBLIC_SANITY_PROJECT_ID=your-actual-project-id-here
     NEXT_PUBLIC_SANITY_DATASET=production
     ```

2. **For Vercel (we'll do this later):**
   - You'll add these same variables in Vercel's dashboard

---

## Step 3: Install Dependencies & Test Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open http://localhost:3000** - you should see your site (it won't have content yet, but it should load)

4. **Start Sanity Studio (optional, for content editing):**
   ```bash
   npm run sanity dev
   ```
   - This opens Sanity Studio at http://localhost:3333
   - You can add/edit projects here

---

## Step 4: Push to GitHub

1. **Initialize git (if not already done):**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio setup"
   ```

2. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Name it: `arnham-portfolio` (or your preferred name)
   - Don't initialize with README
   - Copy the repository URL

3. **Push your code:**
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/arnham-portfolio.git
   git branch -M main
   git push -u origin main
   ```

---

## Step 5: Deploy to Vercel

1. **Import your GitHub repo:**
   - Go to https://vercel.com/new
   - Click "Import Git Repository"
   - Select your `arnham-portfolio` repository
   - Click "Import"

2. **Configure environment variables:**
   - In Vercel's import screen, scroll to "Environment Variables"
   - Add:
     - `NEXT_PUBLIC_SANITY_PROJECT_ID` = your Sanity project ID
     - `NEXT_PUBLIC_SANITY_DATASET` = `production`

3. **Deploy:**
   - Click "Deploy"
   - Wait 2-3 minutes for build to complete
   - Your site will be live at `your-project-name.vercel.app`

---

## Step 6: Add Your Content

### Option A: Using Sanity Studio (Recommended)

1. **Deploy Sanity Studio (one-time setup):**
   - In your project folder, run:
     ```bash
     npm run sanity deploy
     ```
   - Follow prompts to deploy Studio
   - This gives you a URL like `your-project.sanity.studio`

2. **Add projects:**
   - Go to your Sanity Studio URL
   - Click "Create" → "Project"
   - Fill in all fields:
     - **Name**: e.g., "Service NSW – Verifiable Credentials"
     - **Slug**: auto-generated from name
     - **Year**: e.g., 2025
     - **Role Title**: e.g., "Principal Product Designer"
     - **Client**: e.g., "Service NSW"
     - **Summary**: Short 1-2 sentence overview
     - **Featured**: Check this for your 3 flagship projects
     - **NDA**: Check this ONLY for NAB Home Ownership
     - Upload images (Hero Image, Card Image)
     - Add tags
     - Fill in Overview, Problem, Approach, Solution, Outcomes sections

### Option B: Using Sanity API (Advanced)

You can also import content programmatically using the CSV files I created earlier, but Studio is easier.

---

## Step 7: Connect Your Domain

1. **In Vercel dashboard:**
   - Go to your project → **Settings** → **Domains**
   - Add `arnhamdesigns.com`
   - Follow DNS instructions

2. **In your domain registrar (VentraIP):**
   - Add the DNS records Vercel provides
   - Usually:
     - Type: `A` → Value: Vercel's IP
     - Type: `CNAME` → Value: `cname.vercel-dns.com`

3. **Wait for DNS propagation** (can take up to 48 hours, usually faster)

---

## Step 8: Set Up Redirects (SEO)

Your old WordPress URLs need to redirect to new ones. I've created `redirects.csv` with the mapping.

**In Vercel:**
- Create `vercel.json` in your project root:
  ```json
  {
    "redirects": [
      { "source": "/about-me", "destination": "/about", "permanent": true },
      { "source": "/digital-heart", "destination": "/work/digital-heart", "permanent": true },
      { "source": "/wildlife", "destination": "/work/wildlife", "permanent": true },
      { "source": "/service-nsw-verifiable-credentials", "destination": "/work/service-nsw-verifiable-credentials", "permanent": true }
    ]
  }
  ```
- Add all redirects from `redirects.csv`

---

## Troubleshooting

**Site shows "Missing NEXT_PUBLIC_SANITY_PROJECT_ID":**
- Make sure you added environment variables in Vercel
- Redeploy after adding them

**Sanity Studio won't start:**
- Make sure you ran `npm install` first
- Check that `sanity.config.ts` has correct project ID

**Images not loading:**
- Make sure you uploaded images in Sanity Studio
- Check that image URLs are correct in Sanity

**NDA password not working:**
- Password is hardcoded to `NABHomeLoan25` in `app/private/[slug]/page.tsx`
- To change it, edit that file and redeploy

---

## Next Steps

- ✅ Add your 3 flagship projects (Verifiable Credentials, Wildlife, Digital Heart)
- ✅ Add NAB Home Ownership as NDA project
- ✅ Upload images from your `assets/` folder to Sanity
- ✅ Customize colors/fonts in `tailwind.config.ts` and `app/globals.css`
- ✅ Add turtle SVG to home page hero section

---

## Need Help?

If you get stuck, check:
- Vercel docs: https://vercel.com/docs
- Sanity docs: https://www.sanity.io/docs
- Next.js docs: https://nextjs.org/docs
