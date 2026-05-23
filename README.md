# My Blog

A simple blog built with Next.js 16, TypeScript, and CSS Modules. Articles are loaded from a mock API.

## Tech Stack

- **Next.js 16** — App Router, Server Components, Server Actions
- **TypeScript** — type safety
- **CSS Modules** — scoped styles, no conflicts
- **Zustand** — client state management (likes, saved, theme)
- **lightboxapi.ru** — mock API for development

## Project Structure

\`\`\`
src/
├── proxy.ts                    # Auth protection for /admin
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   ├── globals.css             # CSS tokens and utilities
│   ├── blog/                   # Blog pages
│   ├── admin/                  # Admin panel
│   ├── login/                  # Login page
│   ├── ssr/                    # SSR demo page
│   ├── ssg/                    # SSG demo page
│   ├── isr/                    # ISR demo page
│   └── streaming/              # Streaming + Suspense demo
├── components/                 # Reusable components
├── store/                      # Zustand stores
├── hooks/                      # Custom hooks
└── lib/                        # API functions
\`\`\`

## Getting Started

**1. Clone the repository**
\`\`\`bash
git clone https://github.com/Alex-Kukharenko/my-blog.git
cd my-blog
\`\`\`

**2. Install dependencies**
\`\`\`bash
npm install
\`\`\`

**3. Create environment file**

Create `.env.local` in the root of the project:
\`\`\`
NEXT_PUBLIC_API_URL=https://alexk.lightboxapi.ru/posts
ADMIN_TOKEN=secret123
ADMIN_PASSWORD=admin123
\`\`\`

**4. Start development server**
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Admin Panel

The admin panel is protected by cookie-based authentication via `proxy.ts`.

**How to access:**

1. Open [http://localhost:3000/admin](http://localhost:3000/admin)
2. You will be redirected to `/login`
3. Enter the password: `admin123`
4. You will be redirected back to `/admin`

**Admin features:**
- View all articles
- Create new article via Server Action
- Edit existing articles
- Manual cache revalidation button
- Logout button

## Rendering Strategies

| Page | Strategy | Description |
|------|----------|-------------|
| `/ssr` | SSR | Generated on every request, time always changes |
| `/ssg` | SSG | Generated once at build time, time never changes |
| `/isr` | ISR | Regenerated every 60 seconds automatically |
| `/streaming` | SSR + Suspense | Content loads progressively, fast parts shown first |

**How to see the difference:**
\`\`\`bash
npm run build
npm run start
\`\`\`

Open all four pages and refresh — you will see different behavior for each strategy.

## Streaming Demo

The `/streaming` page demonstrates progressive loading:

- **Instant** — page header and static content
- **After 2 seconds** — article list appears
- **After 4 seconds** — statistics appear

Each slow part is wrapped in `<Suspense fallback={<Skeleton />}>`.

## Data Flow

**Blog page**
\`\`\`
/blog → getPosts() → fetch(API_URL) → tags: ['posts'], revalidate: 3600 → render
\`\`\`

**Create article**
\`\`\`
/admin/new → createPost(formData) Server Action
           → validate on server
           → revalidateTag('posts')
           → revalidatePath('/blog')
           → redirect('/admin')
\`\`\`

**Cache revalidation**
\`\`\`
RevalidateButton → revalidateByTag('posts') + revalidateBlog()
\`\`\`

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/posts` | Returns all posts |
| POST | `/api/login` | Sets admin cookie |
| POST | `/api/logout` | Removes admin cookie |

## Available Scripts

\`\`\`bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
\`\`\`

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Base URL for posts API | `https://alexk.lightboxapi.ru/posts` |
| `ADMIN_TOKEN` | Secret token for admin cookie | `secret123` |
| `ADMIN_PASSWORD` | Password for admin login | `admin123` |

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [App Router](https://nextjs.org/docs/app)
- [CSS Modules](https://nextjs.org/docs/app/building-your-application/styling/css-modules)
- [Zustand](https://zustand-demo.pmnd.rs)
- [lightboxapi.ru](https://lightboxapi.ru)