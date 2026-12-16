# ambre: heat pump concept website

A concept marketing site for **ambre**, a fictional UK heat pump installer. Designed and built by [CreativeIyke](https://creativeiyke.com) as a portfolio project.

ambre is not a real company. Prices, specifications, phone numbers and testimonials are illustrative. Grant figures follow the Boiler Upgrade Scheme as published on GOV.UK and Ofgem (checked December 2026).

## Pages

| Page | Path | What it shows |
| --- | --- | --- |
| Home | `/` | Video hero, room-by-room scroll story, interactive home check, install week, itemised quote, aftercare |
| Ambre One | `/ambre-one.html` | Product page: wall picker, how it works, sizes, specifications |
| Grants | `/grants.html` | Grant levels, live grant calculator, eligibility, how ambre applies, FAQ |
| Contact | `/contact.html` | Contact options, validated enquiry form, FAQ |
| Accessibility | `/accessibility.html` | Accessibility statement with test results and known gaps |

## Built with

- Next.js 15 (App Router, static export) and React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion for scroll and interface animation
- Lucide icons
- Sora and Manrope variable fonts (self-hosted through Fontsource)
- Tested with Playwright and axe-core

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
```

This creates a fully static site in the `out` folder, which can be hosted anywhere.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Leave the default settings (Vercel detects Next.js) and click **Deploy**.

## Project structure

```
src/
  app/                 One folder per page, plus layout and global styles
  components/
    Intro.tsx          Loader, navigation and hero
    Rooms.tsx          Room-by-room scroll section
    Product.tsx        Ambre One section on the homepage
    HomeCheck.tsx      Three-step interactive home check
    Story.tsx          Stats, install week, receipt, aftercare, testimonials, footer
    Sub.tsx            Shared pieces for interior pages
    *Page.tsx          The interior pages
    ui.tsx             Photo, Reveal, Lines, CountUp, LiveNumber, logo mark
public/
  img/                 Photos (WebP in two sizes) and the hero video
  icon.svg             Favicon
```

## Credits

- Photos from [Unsplash](https://unsplash.com), used under the Unsplash License.
- Hero video from [Pexels](https://www.pexels.com), used under the Pexels License.
