# Rakesh A — Portfolio

A single-page portfolio site built from Rakesh A's resume: AI/ML student, Coimbatore.

## What's in this folder

- `index.html` — page content (Hero, About, Skills, Education, Achievements & Certifications, Projects, Contact)
- `style.css` — design system (CSS custom properties, dark mode, responsive layout, animations)
- `script.js` — typed-text hero, scroll-reveal, dark/light toggle, mobile nav, contact form
- `RAKESH.pdf` — the resume, linked from the "Download Resume" button
- `README.md` — this file

## Fixes from the previous version

The file set uploaded for this pass had two things that would have kept the site from working at all, plus one page that wasn't the actual site:

1. **`index.html` was a status report, not a portfolio.** It described a portfolio ("navbar," "hero," "skills-grid," etc.) but none of that markup existed — it was a summary page congratulating itself on work that hadn't been done. `style.css` and `script.js` were both written to target elements (`#typed-text`, `.hero`, `.skills-grid`, `.timeline`, `#navbar`, `#hamburger`, `#themeToggle`, …) that had no matching HTML anywhere. This version replaces it with real markup that matches every selector both files expect.
2. **`script.js` had a syntax error.** The `type()` function was missing its closing `}`, and a later block tried to build a multi-line string with single quotes instead of backticks. Either one would have thrown before the rest of the script ran, so *none* of the JavaScript — dark mode, nav highlighting, the scroll-top button — would have worked.
3. **`style.css` had no `:root` block.** Every rule referenced custom properties like `var(--bg)`, `var(--primary)`, `var(--text)` — none of which were ever defined. The page would have rendered with default browser colors (basically unstyled).
4. **The scroll-reveal logic couldn't work.** The observer added a `visible` class to a section's *container*, but the CSS that faded content in was written on the *children* with no relationship to that container's class — so cards would have stayed at `opacity: 0` forever. Rewrote it so the container's `.visible` state now scopes correctly to its children.
5. **The dark-mode toggle had a logic bug.** `localStorage.getItem('theme') || systemPrefersDark ? 'dark' : 'light'` evaluates left-to-right, so *any* saved value (including `"light"`) made the whole expression truthy and always resolved to `'dark'`. Simplified to just read the current `data-theme` attribute instead.
6. **The hero's typed roles didn't match the resume** (`Full Stack Developer`, `React Developer`, `Node.js Developer` — none of which are on the resume). Replaced with roles that match the actual skill set: AI/ML Practitioner, Python Developer, Computer Vision Enthusiast, Problem Solver.

## Things you should double-check before publishing

- **LinkedIn and GitHub links are placeholders (`#`).** The resume listed these as literal text ("Linkedin.Com", "Github.in") rather than real profile URLs, so I didn't invent handles — swap in your actual profile links in `index.html` (search for `aria-label="LinkedIn profile"` and `aria-label="GitHub profile"`, plus the matching footer icons).
- **Education dates look off.** The resume lists HSC as 2022 and SSLC as 2024, which is backwards (SSLC/10th normally comes before HSC/12th). I ordered the timeline SSLC → HSC → degree and kept your original numbers, but you'll want to confirm the actual years.
- **No profile photo was provided.** The hero uses an initials avatar ("RA") with a detection-frame accent (a nod to the YOLO project) instead of a photo. Drop a real photo into an `assets/` folder and swap the `.avatar-circle` div for an `<img>` if you'd like one.
- **The contact form has no backend.** Since this is a static site, submitting it opens the visitor's email client with the message pre-filled (`mailto:`) rather than sending anything server-side. If you want real form submissions, wire it up to a service like Formspree, or a small serverless function.

## Design notes

Dark ink + signal-teal palette (deliberately not the cream/terracotta or neon-on-black look you'll see on a lot of AI-generated portfolios). Space Grotesk for display type, IBM Plex Sans for body text, IBM Plex Mono for data-flavored labels (tags, the "profile.json" model-card in About, timestamps). The About section is framed as a model card — the same kind of document ML practitioners write to describe an actual model — since that's a more specific fit for this resume than a generic bio block.

## Browser support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge). Uses CSS custom properties, `backdrop-filter`, and `IntersectionObserver`.
