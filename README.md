# Sayandip Kundu — Developer Portfolio

A personal full-stack developer portfolio built with React and Vite, structured around modular feature sections, reusable UI primitives, and separated static data.

## Technologies Used

- **React 19** (`react`, `react-dom`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **Framer Motion** (`framer-motion`)
- **Lucide React** (`lucide-react`)
- **Oxlint** (`oxlint`)
- **CSS3** (custom properties, CSS Grid, Flexbox, responsive media queries)

## Local Setup & Commands

### Prerequisites

- Node.js (v18+ recommended) and npm

### Installation

```bash
git clone https://github.com/Sayandip98/portfolio.git
cd portfolio
npm install
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run `oxlint` across the codebase |

## Project Structure

```text
portfolio/
├── public/
│   ├── favicon.png
│   ├── profile.jpg
│   └── Sayandip_Kundu_Resume.pdf
├── src/
│   ├── components/
│   │   ├── common/          # Shared UI helpers (BrandBadge, SectionHeader, ScrollProgress, ScrollToTop, SocialIcons)
│   │   └── layout/          # Structural layout components (Navbar, MobileDrawer, Footer)
│   ├── constants/           # App-wide configuration (resume path, FormSubmit endpoint, section IDs)
│   ├── data/                # Static portfolio content (about, education, projects, skills, socialLinks)
│   ├── hooks/               # Reusable React hooks (useActiveSection, useEscapeKey)
│   ├── pages/               # Page composition (HomePage)
│   ├── sections/            # Feature-based portfolio sections and section subcomponents
│   │   ├── About/
│   │   ├── Contact/
│   │   ├── Education/
│   │   ├── Hero/
│   │   ├── Projects/
│   │   └── Skills/
│   ├── styles/              # Design tokens, base styles, reduced-motion rules, and responsive overrides
│   ├── utils/               # Helper functions (clipboard, smooth scroll, form validation)
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Key Folders

- **`src/components/common/`**: Reusable cross-section components (`SectionHeader`, `BrandBadge`, `ScrollProgress`, `ScrollToTop`, `SocialIcons`).
- **`src/components/layout/`**: Persistent page shell (`Navbar`, `MobileDrawer`, `Footer`) and their stylesheets.
- **`src/sections/`**: Self-contained section folders (`Hero`, `About`, `Skills`, `Projects`, `Education`, `Contact`), each grouping its subcomponents and styles.
- **`src/data/`**: All static portfolio content separated from presentation JSX.
- **`src/hooks/` & `src/utils/`**: Custom React hooks (`useActiveSection`, `useEscapeKey`) and pure utility functions (`clipboard`, `scroll`, `validation`).
- **`src/constants/`**: Shared constants (`RESUME_URL`, `FORMSUBMIT_ENDPOINT`, `SECTION_IDS`).
- **`src/styles/`**: CSS custom properties (`variables.css`), global reset/utilities (`global.css`), reduced-motion rules (`animations.css`), and breakpoint adjustments (`responsive.css`).
