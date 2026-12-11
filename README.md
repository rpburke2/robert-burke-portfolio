# Robert Burke – Portfolio

A two-column developer portfolio (fixed intro sidebar, scrolling content) built with React and Vite.

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs /dist (main site + archive page)
npm run preview
```

## Edit your content
Everything lives in `src/data.js`: bio, skills, experience, projects, social links.

- **Project screenshots:** save images in `public/images/projects/` and set `image: "/images/projects/vega.png"`. Without an image, a gradient placeholder shows.
- **Résumé:** put a PDF at `public/resume.pdf`.
- **Colors/fonts:** the CSS variables at the top of `src/styles.css`.
- **Deploy:** connect the repo to Vercel (framework preset: Vite).

## Structure
```
index.html, archive.html      page entries
src/App.jsx                   layout, spotlight glow, active-nav tracking
src/components/Sidebar.jsx    name, nav, social icons
src/components/Sections.jsx   About, Experience, Projects, Footer
src/archive.jsx               full project archive page
src/data.js                   all content
src/styles.css                all styling (dark theme)
```

## Interactive canvas
`src/components/DevCanvas.jsx` is dependency-free canvas code: a developer behind a laptop (</> on the lid) inside a fading, wobbling dot field. The eyes and head follow the cursor, and clicking adds ripples and floating code glyphs. It floats beside the About text on wide screens and centers above it on smaller ones. Tweak colors at the top of the file, the head spring in `update()`, and dot spacing (`sp`) in `draw()`. It pauses off-screen and shows a static frame for reduced motion.
