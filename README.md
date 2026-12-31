# A Christmas Letter — React + Vite

A magical Christmas landing page with a winter-castle illustration, animated snowfall, and a personalized letter modal.

## Run locally

```bash
npm install
npm run dev
```

## Personalize the recipient

Open `src/App.jsx` and change:

```js
const RECIPIENT_NAME = "Dear Friend";
```

Replace it with the recipient's name. You can also edit the letter text in the same file.

## Build for production

```bash
npm run build
```

The production files will be generated in `dist/`.

## GitHub Pages

For a repository named `christmas-magic`, add this to `vite.config.js`:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/christmas-magic/",
});
```

Then build and publish the `dist` folder using GitHub Pages (or configure GitHub Actions).
