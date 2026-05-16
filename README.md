# My Blog

A simple blog built with Next.js 15, TypeScript, and CSS Modules. Articles are loaded from a mock API.

## Tech Stack

- **Next.js 15** — App Router, Server Components, Static Site Generation
- **TypeScript** — type safety
- **CSS Modules** — scoped styles, no conflicts
- **lightboxapi.ru** — mock API for development

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (header, footer)
│   ├── Layout.module.css
│   ├── page.tsx                # Home page — article list
│   ├── Home.module.css
│   ├── globals.css
│   │
│   └── blog/
│       ├── layout.tsx          # Blog layout (breadcrumbs)
│       ├── BlogLayout.module.css
│       └── [slug]/
│           ├── page.tsx        # Single article page
│           └── BlogPost.module.css
│
└── lib/
    └── posts.ts                # API functions
```

## Getting Started

**1. Clone the repository**
```bash
git clone https://github.com/Alex-Kukharenko/my-blog.git
cd my-blog
```

**2. Install dependencies**
```bash
npm install
```

**3. Create environment file**

Create `.env.local` in the root of the project:
```
API_URL=https://alexk.lightboxapi.ru/posts
```

**4. Start development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/posts` | Returns all posts |
| GET | `/blog/{id}` | Returns single post (mock, always same data) |

## Data Flow

**Home page**
```
/ → app/page.tsx → getPosts() → fetch(API_URL) → render list
```

**Single post page**
```
/blog/3 → app/blog/[slug]/page.tsx → params.slug = "3"
        → getPosts() → posts.find(id === 3) → render post
```

## How It Works

**Home page** — fetches all posts from `/posts`, renders list with links.

**Single post page** — reads `slug` from URL params, fetches all posts, filters by id locally (because mock API returns same data regardless of id).

**Static Generation** — `generateStaticParams()` pre-builds HTML for all post pages at build time, so users get instant responses.

**Caching** — `revalidate: 3600` caches API responses for 1 hour, reducing server load.

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `API_URL` | Base URL for posts API | `https://alexk.lightboxapi.ru/posts` |

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [App Router](https://nextjs.org/docs/app)
- [CSS Modules](https://nextjs.org/docs/app/building-your-application/styling/css-modules)
- [lightboxapi.ru](https://lightboxapi.ru)
