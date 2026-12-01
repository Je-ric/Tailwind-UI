# React Portfolio
An isolated React 19 + Vite 6 + Tailwind CSS 4 migration. The original HTML, CSS and assets outside this folder are untouched. No backend or database.

## Run
From this folder:
```powershell
npm install
npm run dev
```
Use the Local URL printed by Vite. For a production build, run `npm run build`; serve `dist/` as a static website. Run `npm test` for content, filtering and original-file preservation checks. Run `npm run check:classes` to check React markup against the installed Tailwind canonical class suggestions (16px rem baseline).

## Structure
- `src/sections/`: About, Hobbies, Experience, Education, Services, Toolkit, Projects.
- `src/components/`: Navigation, Icon, SkillCard, ProjectCard.
- `src/data/`: original project descriptions/tags, skills/categories and experience note.
- `src/styles/`: original section CSS, with responsive overrides in `src/index.css`.
- `public/images/`: all original images copied into the new project.
- `MD/01_Migration.md`: audit, plan and behavior.

## Preserved and improved
All seven sections, six projects, fifteen skills, social/contact links, toolkit logos, education history, gradients, soft shadows and hover effects are retained. Project selection and skill filters use React state. Keyboard focus, real project buttons, link labels, reduced motion and lazy-loaded content images improve accessibility. Boxicons 2.1.4 uses the same icon classes and CDN stylesheet as the original portfolio. Missing profile placeholder now uses the existing Baymax image.

At desktop widths of at least 1024px and heights of at least 700px, About Me stays stationary while only the right pane scrolls. Small or short viewports use normal document scrolling so profile content is accessible. Navigation wraps on mobile. No dark theme was added because the original has none. Framer Motion is omitted because CSS already supplies the existing animations.

## Dependencies
Runtime: React 19 and React DOM 19. Icons: Boxicons 2.1.4 via CDN; Lucide React was uninstalled. Build tools: Vite 6 (compatible with the installed Node 22.13), Vite React plugin, Tailwind CSS 4 and its Vite plugin. No dependencies removed from the original project.

## Validation results
- Production build passed with Vite 6.4.6.
- Original-file hashes passed; all original HTML, CSS and image bytes remain unchanged.
- Three focused Node tests passed: original preservation, project/skill assets, and filter behavior.
- All 70 original image assets were copied; all migrated static image references resolve.
- Live browser validation remains incomplete: the browser extension was unavailable, and native Chrome control returned “Computer Use was not approved to use Google Chrome.” Viewport checks at 320, 480, 768, 1024, 1440 and 1920px, visual sidebar fitting and actual pointer/keyboard interactions still need browser verification. Build success alone does not verify these behaviors.
- Git diff was unavailable because the parent Git worktree points at an inaccessible path; original hashes provide preservation evidence instead.

## Added skill icons
Alpine.js, Vue.js and Livewire use SVGs from [Devicon](https://github.com/devicons/devicon). The upstream license is retained at `public/images/languages/DEVICON-LICENSE.txt`. Existing skill dates and percentages are preserved. Blade and DaisyUI are not added as separate skills.

## Reusing portfolio styles
Import shared styles once through `src/index.css`. Edit `src/styles/tokens.css` to adjust existing colors, shadow depths or timings centrally. `src/styles/shared.css` provides `neu-raised` (including stronger hover shadow), `neu-surface` (toolkit depth), `neu-inset`, `text-embossed`, `text-outlined`, `text-shadow-soft` and `hover-lift`. Override `--hover-distance` on an element to retain a different lift distance. Components retain their existing transition properties and easing.

Use `ServiceIcon` for the white-bordered circular service icons, `SectionHeading` for toolkit subsection headings, and `ToolkitItem` with the `productivity`, `versionControl` or `design` variant. Toolkit content is in `src/data/toolkit.js`. Social colors use named platform classes and do not depend on link order. Responsive layout and reduced-motion rules remain in `src/index.css`.

## Editing card and link content
- Services: `src/data/services.js`; `ServiceCard` retains the design and development layouts.
- Education: `src/data/education.js`; `EducationItem` shares timeline entry markup.
- Social links: `src/data/social-links.js`; `SocialLink` shares anchor attributes and platform color classes.

This extraction preserved the rendered HTML byte-for-byte. Existing tests, canonical class checking and the production build passed.

## Responsive profile and navigation
The profile is compact and collapsible on mobile and short screens, with a full persistent sidebar on supported desktop sizes. The pill navigation stays at the top while scrolling and highlights the current section using shared gradient and inset-shadow tokens. The tracking hook supports desktop pane scrolling, mobile page scrolling, resizing, direct anchors and the final section. No dependencies were added. Seven tests, the production build, canonical class checks and server-rendered accessibility checks passed; live browser validation remains pending.

Navigation and Skills filters share `.tab-label`, `--shadow-tag-color` and `--shadow-tab-active`. Navigation retains its pill radius and active gradient background; text uses the Skills tab style.
