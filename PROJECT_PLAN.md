# PROJECT PLAN: vbystroem.com Migration (Svelte 5 + Supabase)

## 1. Context & Architecture
- **Source:** Migration from a static site to a full-stack SvelteKit app.
- **Frontend:** Svelte 5 (using Runes: $state, $derived, $props).
- **Backend:** SvelteKit Server Actions + Supabase (@supabase/ssr).
- **Styling:** Native CSS (Zero SCSS). Use CSS Nesting and Custom Properties.
- **Auth:** GitHub OAuth via Supabase (Owner-only access for /admin).
- **Hosting:** Node.js environment (Adapter-node) for IONOS VPS.

## 2. Technical Instructions for AI
### A. Styling Migration
- Convert all `.scss` files to `.css`.
- Replace SCSS variables with CSS Custom Properties in `src/app.css`.
- Flatten or convert SCSS nesting to Native CSS Nesting.
- Use Svelte's scoped `<style>` tags for component-specific layouts.

### B. Database & Auth Logic
- Implement `src/hooks.server.ts` using `@supabase/ssr` to manage sessions.
- Create a protected `/admin` layout that redirects to `/login` if no session exists or if the user is not the owner.
- Implement a `slugify` utility for blog posts and projects.

### C. Feature Implementation
- **Admin Dashboard:** Create forms with Server Actions to:
  1. Upload project/blog images to Supabase Storage ('project-media' bucket).
  2. Insert/Update project and blog records in Supabase.
- **Project/Blog Hub:** Build dynamic routes `/[type]/[slug]` that fetch data from Supabase.
- **CV/Bio:** Render these from local `.md` files in `src/lib/content/` using a Markdown parser (e.g., `snarkdown`).
- **Contact Form:** Build a SvelteKit Action to send form data to an external Email API (Resend/SendGrid). No DB storage required.

## 3. Data Schema (For Reference)
- `projects`: id, title, description, github_url, live_url, image_url, slug, created_at.
- `posts`: id, title, content (markdown), slug, published (bool), created_at.

## 4. Deployment Config
- Use `@sveltejs/adapter-node`.
- Set up a `build` script optimized for a production VPS environment.