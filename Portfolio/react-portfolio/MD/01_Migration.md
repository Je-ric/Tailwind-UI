# React Portfolio Migration
Separate static frontend preserving the original portfolio.

## Audit and plan
Seven existing sections: About Me, hobbies/interests, experience/skills, education, services, toolkit, projects. Existing interactions: five skill filters, six project selectors, social/contact links, hover shadows and animated skill bars. Existing typography is Oswald, with a gray background and colorful neumorphic highlights. No existing theme toggle or backend exists.

The original index fetches whole HTML documents; injected scripts do not initialize. The profile references a missing placeholder image. Some layouts use viewport breakpoints that become too dense beside a sidebar. Social links repeat IDs and project selectors are mouse-only.

Plan: copy all assets and seven section styles into this isolated folder; convert static section markup to JSX; extract skill/project data; use React state and real buttons; add a desktop viewport grid with a stationary left sidebar and scrolling right pane. Stack on small or short screens so all content stays accessible. Keep colors, shadows, section order and content. Use the original Boxicons 2.1.4 icons per the updated user instruction. No backend, database, auth or new theme system is needed.

## Files Used (Source of Truth)
- src/App.jsx and src/index.css: layout and responsive behavior.
- src/sections/: seven migrated sections.
- src/components/: icons, navigation, project and skill cards; ServiceIcon, SectionHeading, ToolkitItem, ServiceCard, EducationItem and SocialLink share repeated markup.
- src/data/: projects, skills, toolkit, services, education and social links.
- src/styles/tokens.css: shared colors, shadow depths, text effects and motion durations.
- src/styles/shared.css: reusable surfaces, text treatments, hover lift and service icon styling.
- src/styles/: section-specific effects and layouts.
- scripts/check-canonical-classes.mjs: canonical class check using the installed Tailwind design system.
- public/images/: copied original assets.

## Conditions (If / Then)
- If desktop width and usable height are available:
  - Then only the right main pane scrolls; About Me stays stationary and its card fills the available sidebar height, with contact buttons centered at the bottom.
- If narrow or short:
  - Then content stacks and document scrolling keeps all profile details accessible.
- If a skill category is chosen:
  - Then React filters skills by their original categories.
- If a project is chosen:
  - Then its original description, image and tags replace the selection prompt.
- If reduced motion is enabled:
  - Then animation and smooth scrolling are disabled.

### Education layout

The education portrait is removed per the user request. Timeline cards use the full section width; original image assets remain available.

## Sequences (Typical Flow)
1. Read About Me and use the social links.
2. Navigate the right pane using section anchors.
3. Filter skills and select projects using keyboard or pointer.

## Validation
See README.md for commands and the validation report. Original files are hashed before migration and checked afterward.

## Shared styling refactor
Plan: extract existing colors, shadow variants and animation durations into tokens.css; place reusable surface, text-effect and hover classes in shared.css. Keep existing depth, timing and responsive rules. Extract repeated service icons, toolkit items and toolkit headings into focused React components. Remove duplicate media queries, unused social ID rules and redundant breakpoint classes. Use named social classes to preserve colors when links are reordered. Validate server rendering, content/assets, canonical classes and the production build. Temporary pre-refactor snapshots were unavailable across isolated execution sessions, so a full before/after DOM comparison could not be completed. Live visual validation remains unavailable because Chrome control was denied earlier.

Refactor validation: production build, three existing tests, Tailwind canonical class scan, server rendering of all sections/cards, and CSS parsing/custom-property reference/cycle checks passed. Social layout and colors now live together in profile.css. Original standalone files remain unchanged.

## Data-driven cards and links
- `src/components/ServiceCard.jsx` renders the existing design and development variants from `src/data/services.js` (six cards).
- `src/components/EducationItem.jsx` renders four entries from `src/data/education.js`, retaining dates, milestones, circle colors and school names.
- `src/components/SocialLink.jsx` renders nine links from `src/data/social-links.js`, retaining destinations, labels, optional titles, named platform colors and safe external-link attributes.

If an entry is added or updated, edit its data file; shared structure stays in its component. No CSS, layout rules or interactions changed in this extraction. Validation confirmed byte-for-byte identical server-rendered HTML before and after, three passing existing tests, zero canonical class suggestions and a successful production build.

Social button transitions use `--motion-normal`. Service descriptions, the introduction and development-card headings/icons reuse `text-shadow-soft`; the existing gradient hover still removes their text shadow.

## Section spacing and gutters
`--space-page` controls equal outer gutters and sidebar/content separation; `--space-pane` controls equal padding inside the content pane. Both use 16px on mobile and 24px from 640px. `--space-section` controls the single gap between navigation and sections: 32px on mobile and 48px on larger screens. Section roots no longer add their own outer margins or padding. Internal card spacing stays section-specific. Main-pane children do not shrink inside the desktop scroll area; the sidebar remains stationary.

## Compact profile and active navigation
- On stacked layouts (under 1024px wide or under 700px tall), About Me starts as a compact photo/introduction card. A native button toggles details and contact links using React state, `aria-expanded` and `aria-controls`. Hidden details leave the keyboard navigation order. Desktop CSS always displays the full profile and hides the toggle.
- Navigation stays sticky in its scrolling container. `src/hooks/useActiveSection.js` watches both pane and window scrolling, viewport size changes, hash changes and resized sections; updates are batched with requestAnimationFrame and listeners are cleaned up on unmount. `src/hooks/section-visibility.js` selects the section at the activation line and accounts for a short final section at the scroll end.
- The active link uses `aria-current="location"`, the shared blue/mint gradient, Skills tab typography/text shadow and the shared active-tab inset shadow. Wrapped navigation height is measured for anchor offsets, so section headings clear the sticky navigation. Initial section hashes are retained. Forced-color and reduced-motion preferences remain supported.
- Validation: seven tests passed, including long-section boundaries, upward/downward selection and the final-section edge case; production build and canonical class checks passed. Server rendering verified the accessible collapse control and exactly one active navigation link. Live browser interaction and responsive visual verification remain unavailable due to the earlier Chrome-control denial.
