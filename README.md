# AutoDrive

A car dealership website with a scroll-driven, interactive showroom. It is a
proof of work, not a real dealership.

**Author:** Muhammad Awais Abdullah ([Awadul](https://github.com/Awadul)), Islamabad\
**Contact:** awaisabdullahm@gmail.com

Pulled from [ainergiz/design-inspirations](https://github.com/ainergiz/design-inspirations).

## Stack

- Next.js 16 with App Router
- React 19
- Tailwind CSS v4
- TypeScript
- framer-motion and lucide-react

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `app/page.tsx` — the front page
- `components/autodrive/` — one file per section; `AutoDrive.tsx` puts them together
- `components/autodrive/data.ts` — cars, filters, "making of" texts and menu links
- `public/images/autodrive/` — photos, the opening film and the website tour video

## Skills

The design skills live in `.claude/skills/`:

- `create-new-design` — scaffold a design with preview, detail page, and entry
- `component-variants` — light and dark color token mapping
- `expandable-card`, `stacked-cards`, `nested-card`, `image-carousel`, `dropdown-menu`, `glassmorphism` — UI pattern guides
