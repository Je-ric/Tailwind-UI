# React Portfolio Migration
Separate static frontend preserving the original portfolio.

## Audit and plan
Seven existing sections: About Me, hobbies/interests, experience/skills, education, services, toolkit, projects. Existing interactions: five skill filters, six project selectors, social/contact links, hover shadows and animated skill bars. Existing typography is Oswald, with a gray background and colorful neumorphic highlights. No existing theme toggle or backend exists.

The original index fetches whole HTML documents; injected scripts do not initialize. The profile references a missing placeholder image. Some layouts use viewport breakpoints that become too dense beside a sidebar. Social links repeat IDs and project selectors are mouse-only.

Plan: copy all assets and seven section styles into this isolated folder; convert static section markup to JSX; extract skill/project data; use React state and real buttons; add a desktop viewport grid with a stationary left sidebar and scrolling right pane. Stack on small or short screens so all content stays accessible. Keep colors, shadows, section order and content. Use the original Boxicons 2.1.4 icons per the updated user instruction. No backend, database, auth or new theme system is needed.

## Files Used (Source of Truth)
- src/App.jsx and src/index.css: layout and responsive behavior.
- src/sections/: seven migrated sections.
- src/components/: icons, navigation, project and skill cards.
- src/data/: projects and skills.
- src/styles/: copied original section CSS.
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
