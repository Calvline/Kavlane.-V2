# Kavlane React Site

Converted from the Claude HTML export into a clean Vite + React project.

## Run locally

```bash
npm install
npm run dev
```

## Build for deployment

```bash
npm run build
```

The production output will be generated in the `dist/` folder.

## Structure

```txt
src/
  App.jsx      Main React components and page data
  App.css      Styling, responsive layout, animations
  main.jsx     React entry point
public/reference/
  original-claude-export.html
  original-hero.png
```

## Notes

- The Claude-specific tags like `sc-for`, `image-slot`, and `x-dc` were removed.
- Repeated content is now mapped from arrays in `App.jsx`.
- The FAQ, live feed, counters, and process visual are now native React state/effects.
- Update `mailto:hello@kavlane.com` and social links before going live.
