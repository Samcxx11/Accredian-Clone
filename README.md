# Accredian Enterprise — Landing Page

A full-featured, responsive clone of the Accredian Enterprise website built with Next.js 15 (App Router), Tailwind CSS, and TypeScript.

## Sections Built
- Navbar (sticky, mobile-responsive)
- Hero with stats + gradient background
- Partner logos marquee (IITs, IIMs, etc.)
- Platform features (6-card grid)
- Programs section (6 domain cards)
- How It Works (5-step process)
- Testimonials
- CTA Banner
- Lead Capture Form with API route
- Footer

---

## Local Setup (Step-by-Step)

### Prerequisites
- Node.js >= 18.x
- npm >= 9.x

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/accredian-enterprise.git
cd accredian-enterprise
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run dev server
```bash
npm run dev
```
Open http://localhost:3000

### 4. Production build (optional)
```bash
npm run build
npm start
```

---

## Deploy on Vercel

### Option A: Vercel Dashboard
1. Push to GitHub:
```bash
git init && git add . && git commit -m "init"
git remote add origin https://github.com/YOUR_USERNAME/accredian-enterprise.git
git push -u origin main
```
2. Go to vercel.com → Add New Project → Import your repo
3. Leave all settings default → Click Deploy
4. Live at https://your-project.vercel.app in ~60 seconds

### Option B: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## Project Structure
```
src/
  app/
    globals.css        # CSS variables + custom utilities
    layout.tsx         # Root layout
    page.tsx           # Main page
    api/leads/route.ts # Lead capture API (POST + GET)
  components/
    Navbar.tsx
    Hero.tsx
    Partners.tsx
    Platform.tsx
    Programs.tsx
    HowItWorks.tsx
    Testimonials.tsx
    CTABanner.tsx
    Contact.tsx
    Footer.tsx
```

---

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Google Fonts (Sora + DM Sans)
- Next.js API Routes (lead capture)

---

## AI Usage (Claude by Anthropic)

**Where AI helped:**
- Scaffolded all 10 components from business description
- Designed CSS variable system and reusable utility classes
- Wrote realistic content based on Accredian's actual services
- Generated the /api/leads API route with validation
- Responsive layout patterns

**What I modified manually:**
- Fixed TypeScript apostrophe parsing bugs
- Tuned spacing, font sizes (clamp()), color values
- Adjusted marquee animation and fade masks
- Verified all content against Accredian's real offerings
- Wrote deployment docs

---

## Design Decisions
- Color: Deep navy + electric blue + cyan — professional, tech-forward
- Typography: Sora (headings) + DM Sans (body) — avoids generic Inter
- Glass cards: backdrop-blur with low-opacity borders for depth
- No images: All visual interest from CSS gradients — zero load time penalty

---

## Improvements with More Time
1. PostgreSQL/Supabase for real lead storage
2. Email notifications on form submit (Resend/SendGrid)
3. Scroll-triggered animations (Intersection Observer)
4. Blog from headless CMS (Sanity)
5. Individual program detail pages
6. Admin dashboard for lead management
7. Unit tests (Jest + React Testing Library)
# Accredian-Clone
