# Project Styleguide

This document outlines the design system and code conventions for the React + Vite + TypeScript blog project.

## Table of Contents

- [Technology Stack](#technology-stack)
- [Colors](#colors)
- [Typography](#typography)
- [Spacing](#spacing)
- [Components](#components)
- [Layout](#layout)
- [Code Conventions](#code-conventions)
- [File Organization](#file-organization)
- [Development Commands](#development-commands)

## Technology Stack

- **Framework**: React 18 with Vite build tool
- **Language**: TypeScript with strict configuration
- **Routing**: React Router DOM v7
- **Styling**: Pure CSS with CSS Custom Properties
- **Content**: MDX for blog posts with frontmatter
- **Internationalization**: i18next with React integration
- **Icons**: SVG components via SVGR

## Colors

### Color System

The project uses a comprehensive color system with semantic naming:

#### Brand Colors
- **Primary**: `--primary-color` (#EFB04D) - Used for primary buttons, important UI elements
- **Secondary**: `--secondary-color` (#85AF9F) - Used for accents and secondary elements

#### Color Ramps
- **Amber-Orange**: `--amber-orange-50` to `--amber-orange-950`
- **Celestial-Blue**: `--celestial-blue-50` to `--celestial-blue-950`
- **Black Scale**: `--black-50` to `--black-950`
- **Pastel-Orange**: `--pastel-orange-50` to `--pastel-orange-950`
- **Army-Green**: `--army-green-50` to `--army-green-950`

#### Semantic Colors
- **Backgrounds**: 
  - `--background-color-1` (#F7DDAD)
  - `--background-color-2` (#FCF2DE)
  - `--background-color-3` (#F3EBDE)
  - `--background-color-4` (#85AF9F)
- **Text Colors**:
  - `--text-primary` (#524939)
  - `--text-color-white` (#FFFFFF)
- **Footer**: `--bottom-footer-bg-color` (#434343)

## Typography

### Font Families

- Primary: 'Inter', sans-serif

### Font Sizes

- **Small**: `--font-size-small` (16px) - Supporting text, footnotes
- **Medium**: `--font-size-medium` (18px) - Regular paragraph text
- **Large**: `--font-size-large` (24px) - Highlighted text, hero subtitles

### Heading Sizes

- **H1**: `--font-size-h1` (64px) - Page titles, hero headings
- **H2**: `--font-size-h2` (40px) - Section titles
- **H3**: `--font-size-h3` (32px) - Sub-section titles
- **H4**: `--font-size-h4` (24px) - Card titles, emphasized content
- **H5**: `--font-size-h5` (18px) - Small headings, nav links
- **H6**: `--font-size-h6` (16px) - Minimal headings

## Spacing

- **Navigation Height**: `--top-nav-height` (80px)
- **Button Padding**: 16px 24px
- **Border Radius**: 10px (buttons)

## Components

### Atomic Design Structure

The project follows an atomic design methodology with strict component hierarchy:

#### Atoms (Basic Building Blocks)
- `Button` - Interactive buttons with primary/secondary variants
- `Heading` - Typography headings (h1-h6) with consistent styling
- `Text` - Paragraph text with size variants (small, medium, large)
- `Link` - Styled anchor elements for navigation
- `Icon` - SVG icon components
- `Image` - Optimized image component
- `Tag` - Small labels for categorization
- `SkillChip` - Specialized chip for skills display

#### Molecules (Simple Combinations)
- `HeadingWithUnderline` - Heading with decorative underline
- `ProjectCard` - Card component for project display
- `SkillGroup` - Grouped skills with category
- `ContactForm` - Form for contact interactions

#### Organisms (Complex UI Sections)
- `HeroBlock` - Main hero section
- `AboutBlock` - About section with content
- `ProjectsBlock` - Projects showcase section
- `Navbar` - Site navigation
- `Footer` - Site footer with links

### Button Variants

- **Primary**: Solid background with the primary color
- **Secondary**: Transparent with primary color border, transitions to primary on hover

### Text Variants

- **Small**: 16px
- **Medium**: 18px
- **Large**: 24px

### Heading Usage

Use the Heading component with the appropriate `level` prop:
```tsx
<Heading level="h1">Page Title</Heading>
<Heading level="h2">Section Title</Heading>
```

## Layout

### Main Layout Structure

```
<div className="layout">
  <header>
    <Navbar />
  </header>
  <main>
    {content}
    <footer>
      <Footer />
    </footer>
  </main>
</div>
```

## Code Conventions

### Component Structure

- Use functional components with TypeScript interfaces
- Export components as named exports from component files
- Re-export through index.ts files for clean imports
- Use separate CSS files for styling (avoid CSS-in-JS)
- Follow Props destructuring with default values
- Use React.ReactNode for children props

```tsx
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

export const Button = ({ 
  children, 
  variant = 'primary', 
  onClick 
}: ButtonProps) => {
  return (
    <button 
      className={`button button--${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
```

### CSS Naming and Architecture

- Use kebab-case for CSS classes
- Follow BEM methodology: `.block__element--modifier`
- Use CSS Custom Properties for theming
- Organize CSS variables in `/src/resources/css/`
- Component-specific styles in component directories

```css
/* BEM Example */
.button {
  /* Base styles */
}

.button--primary {
  background-color: var(--primary-color);
}

.button--secondary {
  border: 1px solid var(--primary-color);
}
```

### TypeScript Standards

- Use strict TypeScript configuration
- Define prop types with interfaces (not type aliases for props)
- Export types when they might be reused across components
- Use proper typing for event handlers and refs
- Avoid `any` type - use proper typing or `unknown`

### File Naming Conventions

- **Components**: PascalCase (e.g., `Button.tsx`, `ProjectCard.tsx`)
- **Utilities**: camelCase (e.g., `formatDate.ts`)
- **CSS Files**: kebab-case (e.g., `button.css`, `project-card.css`)
- **Directories**: PascalCase for component directories
- **Constants**: SCREAMING_SNAKE_CASE in dedicated files

### Import/Export Patterns

- Use named exports for components
- Group imports: external libraries, internal utilities, components, types
- Use index.ts files for barrel exports

```tsx
// External imports
import React from 'react';
import { useTranslation } from 'react-i18next';

// Internal imports
import { Button } from '../atoms';
import type { ProjectType } from '../../types';

// Styles
import './ProjectCard.css';
```

## File Organization

### Directory Structure

```
src/
├── components/          # Component library
│   ├── atoms/          # Basic building blocks
│   ├── molecules/      # Simple combinations
│   └── organisms/      # Complex UI sections
├── i18n/               # Internationalization setup
├── layouts/            # Page layout components
├── pages/              # Route-based page components
├── posts/              # MDX blog posts with frontmatter
└── resources/          # Global CSS variables and styles
```

### Component Directory Structure

Each component should follow this pattern:

```
ComponentName/
├── ComponentName.tsx    # Main component file
├── ComponentName.css    # Component styles
└── index.ts            # Re-export file
```

### MDX and Content

- Blog posts in `/src/posts/` as `.mdx` files
- Use frontmatter for metadata (title, date, tags, etc.)
- Custom MDX components in `/src/components/MDXComponents/`

## Development Commands

```bash
# Development server
npm run dev

# Build for production  
npm run build

# Lint code
npm run lint

# Type checking
npm run typecheck

# Preview production build
npm run preview
```