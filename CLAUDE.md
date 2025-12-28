# CLAUDE.md - AI Assistant Guide

This document provides comprehensive information about the **AI Arranger - Psytrance Edition** codebase for AI assistants working on this project.

## Project Overview

**AI Arranger - Psytrance Edition** is a client-side AI-powered music arrangement tool specialized in Psytrance subgenres. It generates song structures, chord progressions, and exports MIDI & ABC notation.

- **Type**: Web Application (React SPA)
- **Purpose**: Music production assistant for Psytrance artists
- **Deployment**: Client-side only (no backend required)
- **AI Integration**: Google Gemini API for chatbot assistance

## Tech Stack

### Core Technologies
- **React**: v19.2.0 (latest with functional components & hooks)
- **TypeScript**: v5.8.2 (strict type checking)
- **Vite**: v6.2.0 (build tool & dev server)
- **Node.js**: Required for development

### Key Dependencies
- **Tone.js**: v15.1.22 - Web Audio framework for music playback
- **@google/genai**: Latest - Google Gemini AI integration
- **MidiWriter**: Loaded via CDN - MIDI file generation
- **Tailwind CSS**: Utility-first CSS (configured in index.html)

### Development Tools
- **@vitejs/plugin-react**: v5.0.0 - React plugin for Vite
- **@types/node**: v22.14.0 - Node.js type definitions

## Project Structure

```
-meine-MIDI-APP/
├── components/           # React components
│   ├── ArrangerView.tsx # Main arrangement interface
│   ├── EditorView.tsx   # ABC notation editor
│   ├── ChatBot.tsx      # AI chatbot overlay
│   └── Tooltip.tsx      # Reusable tooltip component
├── services/            # Business logic services
│   ├── midiService.ts   # MIDI file generation & export
│   └── abcService.ts    # ABC notation generation
├── utils/               # Utility functions
│   └── musicTheory.ts   # Music theory calculations & generators
├── Neuer Ordner/        # Legacy/backup files (ignore for development)
├── App.tsx              # Main application component
├── index.tsx            # React entry point
├── types.ts             # TypeScript type definitions
├── constants.ts         # Genre data, section configs, chord progressions
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Dependencies & scripts
├── index.html           # HTML entry point with CDN scripts
├── metadata.json        # App metadata
└── LICENSE.txt          # License information
```

## Key Files Deep Dive

### `types.ts`
Defines all TypeScript interfaces and enums:
- `View`: Enum for ARRANGER/EDITOR views
- `GenreData`: Genre configuration (BPM, structures, instruments, keys)
- `SectionConfig`: Section properties (color, energy, bars, description)
- `Section`: Individual arrangement section data
- `AppState`: Global application state
- `KeyData`: Musical key information

### `constants.ts`
Contains all static configuration data:
- `GENRES`: 8 Psytrance subgenres (Goa Trance, Full-On, Dark Psy, Forest, Progressive Psy, Hi-Tech, Twilight, Suomi)
- `SECTIONS_CONFIG`: 11+ section types (Intro, Build, Drop, Breakdown, etc.)
- `PRODUCTION_TIPS`: Array of music production advice
- `ROMAN_NUMERALS`: Chord progressions for different scales (Major, Minor, Phrygian, Locrian, Mixolydian, Dorian)
- `MOODS`: 4 mood options (Energetic, Dark, Hypnotic, Euphoric)

### `utils/musicTheory.ts`
Core music theory algorithms:
- `getScaleType()`: Extract scale type from key string
- `generateProgression()`: Generate chord progressions based on scale & energy
- `generateArrangementData()`: Main generator for arrangement, BPM, and key
- `formatTime()`: Format seconds to MM:SS
- `calculateTotalDuration()`: Calculate total track duration from sections

### `services/midiService.ts`
MIDI functionality:
- `downloadMidi()`: Export ABC to MIDI file (simplified implementation)
- `getMidiDataUri()`: Generate data URI for drag-and-drop MIDI export
- Uses `window.MidiWriter` from CDN (loaded in App.tsx)

### `services/abcService.ts`
ABC notation generation:
- `generateAbc()`: Convert arrangement sections to ABC notation format
- Handles key signatures, tempo (Q:), meter (M:4/4), note length (L:1/4)
- Generates rhythmic patterns based on section energy

### `App.tsx`
Main application component:
- Manages view switching (Arranger ↔ Editor)
- Global app state management
- Dynamically loads MidiWriter & Tone.js from CDN
- Layout structure with header, nav, main content, footer, and chatbot overlay

## Configuration Files

### `vite.config.ts`
- **Server**: Port 3000, host 0.0.0.0
- **Plugins**: React plugin enabled
- **Environment**: Exposes `GEMINI_API_KEY` as `process.env.API_KEY` and `process.env.GEMINI_API_KEY`
- **Path Alias**: `@/` → root directory

### `tsconfig.json`
- **Target**: ES2022
- **Module**: ESNext with bundler resolution
- **JSX**: react-jsx (React 17+ transform)
- **Experimental Decorators**: Enabled
- **Path Alias**: `@/*` maps to `./*`
- **Strict Mode**: Library checks skipped, isolated modules enforced

### `.gitignore`
Standard Node.js/Vite ignores:
- `node_modules/`, `dist/`, `dist-ssr/`
- Log files (`*.log`)
- Local environment files (`*.local`)
- IDE folders (`.vscode/`, `.idea/`)

## Development Workflow

### Setup
```bash
# Install dependencies
npm install

# Set environment variable (create .env.local)
# GEMINI_API_KEY=your_gemini_api_key_here

# Run development server
npm run dev
# Accessible at http://localhost:3000
```

### Build & Preview
```bash
# Production build
npm run build

# Preview production build
npm run preview
```

### Common Development Tasks

1. **Adding a New Genre**:
   - Update `GENRES` in `constants.ts` with new genre data
   - Include: `bpmRange`, `description`, `structures`, `instruments`, `keys`

2. **Adding a New Section Type**:
   - Update `SECTIONS_CONFIG` in `constants.ts`
   - Specify: `color` (Tailwind gradient classes), `energy` (1-10), `defaultBars`, `description`

3. **Modifying Music Theory Logic**:
   - Edit `utils/musicTheory.ts`
   - Key functions: `generateProgression()`, `generateArrangementData()`

4. **Updating UI Components**:
   - Components use Tailwind CSS utility classes
   - Dark theme with purple/pink accent colors
   - Material Icons for icons (loaded via CDN in index.html)

## Code Conventions

### TypeScript
- **Always use explicit types**: Avoid `any` except for external libraries (e.g., `window.MidiWriter`)
- **Functional components**: Use `React.FC<Props>` pattern
- **Hooks**: useState, useEffect, useRef (no class components)
- **Interfaces over types**: Use `interface` for object shapes, `type` for unions/intersections

### React Patterns
- **State management**: Local state with useState, lifted state for shared data
- **Props**: Always define `interface Props` for component props
- **Event handlers**: Prefix with `handle` (e.g., `handleGenerate`, `handleSectionClick`)
- **Refs**: Use `useRef` for DOM access and mutable values

### File Organization
- **One component per file**: Component name matches filename
- **Co-locate related code**: Keep services, utils, and components in respective folders
- **Index files**: `index.tsx` and `index.html` at root level
- **No barrel exports**: Import directly from files

### Naming Conventions
- **Components**: PascalCase (e.g., `ArrangerView`, `ChatBot`)
- **Files**: Match component name (e.g., `ArrangerView.tsx`)
- **Functions**: camelCase (e.g., `generateArrangementData`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `GENRES`, `SECTIONS_CONFIG`)
- **Interfaces**: PascalCase (e.g., `AppState`, `Section`)
- **Enums**: PascalCase with UPPER_CASE values (e.g., `View.ARRANGER`)

### Styling
- **Tailwind CSS**: Use utility classes exclusively
- **Color palette**:
  - Background: `bg-gray-900`, `bg-gray-800`
  - Borders: `border-gray-800`, `border-gray-700`
  - Text: `text-white`, `text-gray-400`, `text-purple-400`
  - Accents: `pink-500`, `pink-600`, `purple-600`
- **Responsive**: Mobile-first with `md:` breakpoints
- **Dark mode**: Default and only theme

### Comments
- **German language**: Production tips and descriptions in German (original project language)
- **English**: Code comments in English
- **TSDoc**: Document complex functions with JSDoc-style comments
- **Inline comments**: Use sparingly, prefer self-documenting code

## Musical Concepts

### Psytrance Subgenres
1. **Goa Trance** (130-150 BPM): Melodic, hypnotic, Phrygian scales
2. **Full-On** (140-148 BPM): Energetic, rolling basslines
3. **Dark Psy** (150-165 BPM): Dark, fast, atmospheric
4. **Forest** (145-150 BPM): Organic, tribal, deep
5. **Progressive Psy** (128-138 BPM): Groovy, minimal
6. **Hi-Tech** (160-200 BPM): Extremely fast, technical, chaotic
7. **Twilight** (145-148 BPM): Between Dark and Full-On
8. **Suomi** (135-150 BPM): Humorous, funky, weird

### Section Types
- **Energy Levels**: 1-10 scale (1=ambient, 10=full power)
- **Bar Counts**: Typically 8, 16, or 32 bars
- **Common Sections**: Intro, Build, Drop, Breakdown, Outro
- **Psytrance-specific**: Goa Loop, Full Power, Insanity, Swamp Section

### Scale Types Supported
- Major, Minor (standard)
- Phrygian, Locrian, Mixolydian, Dorian (modes)
- Roman numeral chord notation for each scale

## Environment Variables

Create `.env.local` in project root:
```env
GEMINI_API_KEY=your_google_gemini_api_key_here
```

This key is used by the ChatBot component for AI assistance.

## External Dependencies (CDN)

Loaded dynamically in `App.tsx`:
- **MidiWriter**: `https://cdn.jsdelivr.net/npm/midi-writer-js@2.1.4/browser.min.js`
- **Tone.js**: `https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.49/Tone.js`

Loaded in `index.html`:
- **Material Icons**: Google Fonts
- **Tailwind CSS**: CDN script with custom config

## Known Limitations & TODOs

### Current Limitations
1. **MIDI Export**: Simplified implementation, doesn't fully parse ABC to MIDI
2. **Audio Playback**: Not yet implemented (Tone.js loaded but unused)
3. **No Persistence**: State resets on page reload
4. **No User Auth**: Fully client-side, no user accounts

### Potential Improvements
- Implement full ABC to MIDI conversion
- Add audio playback with Tone.js
- Add local storage for state persistence
- Implement more sophisticated chord progression algorithms
- Add custom section creation UI
- Export to DAW-specific project formats
- Add audio effects preview

## Git Workflow

### Branch Naming
- Feature branches: `claude/claude-md-<session-id>-<suffix>`
- Always develop on Claude-specific branches
- Main branch: (not specified in current repo state)

### Commit Messages
- Use descriptive commit messages in English
- Format: `<action>: <description>`
- Examples:
  - `feat: Add new Forest genre presets`
  - `fix: Correct BPM calculation in Dark Psy`
  - `docs: Update CLAUDE.md with new conventions`
  - `refactor: Simplify chord progression logic`

### Common Git Operations
```bash
# Check current branch
git status

# Create and switch to new branch
git checkout -b claude/feature-name

# Commit changes
git add .
git commit -m "feat: Add new feature"

# Push to remote
git push -u origin claude/feature-name

# Fetch updates
git fetch origin
```

## Testing Guidelines

### Manual Testing
1. **Generate Arrangement**: Test all genre/mood combinations
2. **Section Interactions**: Click sections, verify active state
3. **ABC Editor**: Switch views, verify ABC content
4. **MIDI Export**: Download and validate MIDI files
5. **Responsive Design**: Test on mobile and desktop viewports

### Browser Compatibility
- **Chrome/Edge**: Primary target (latest versions)
- **Firefox**: Should work (test Web Audio API compatibility)
- **Safari**: May have issues with audio context (requires user interaction)

## Performance Considerations

### Bundle Size
- React 19 is relatively large (~130KB minified)
- Consider lazy loading EditorView if not immediately needed
- External CDN scripts loaded async

### Runtime Performance
- Arrangement generation is fast (<100ms typical)
- ABC generation is synchronous, consider debouncing for large arrangements
- MIDI generation uses simple loop, scales linearly with bars

## Troubleshooting

### Common Issues

**Issue**: "MidiWriter library not loaded yet"
- **Cause**: CDN script not finished loading
- **Fix**: Ensure user waits 2-3 seconds after page load

**Issue**: Environment variable not found
- **Cause**: `.env.local` missing or incorrect key name
- **Fix**: Create `.env.local` with `GEMINI_API_KEY=...`

**Issue**: TypeScript errors on import paths
- **Cause**: Path alias not resolving
- **Fix**: Verify `tsconfig.json` and `vite.config.ts` alias config match

**Issue**: Tailwind classes not applying
- **Cause**: CDN script not loaded or incorrect class names
- **Fix**: Check browser console, verify CDN in `index.html`

## AI Assistant Best Practices

### When Making Changes
1. **Always read files first**: Use Read tool before editing
2. **Preserve types**: Maintain TypeScript type safety
3. **Match existing patterns**: Follow established code conventions
4. **Test affected areas**: Manually verify changes work
5. **Update this file**: Keep CLAUDE.md current with major changes

### Code Review Checklist
- [ ] TypeScript types are explicit and correct
- [ ] Component props have defined interfaces
- [ ] Tailwind classes follow project color scheme
- [ ] Function names follow camelCase convention
- [ ] No console.log statements in production code
- [ ] Comments are in English (except user-facing German text)
- [ ] No unused imports or variables
- [ ] Code is formatted consistently

### Communication Style
- Be concise and technical
- Reference specific file paths with line numbers (e.g., `App.tsx:42`)
- Explain music theory concepts when relevant
- Suggest alternatives when proposing changes
- Ask for clarification on ambiguous requirements

## Resources

### Official Documentation
- **React**: https://react.dev/
- **TypeScript**: https://www.typescriptlang.org/
- **Vite**: https://vitejs.dev/
- **Tone.js**: https://tonejs.github.io/
- **Tailwind CSS**: https://tailwindcss.com/
- **Google Gemini**: https://ai.google.dev/

### Music Theory References
- **ABC Notation**: http://abcnotation.com/
- **Roman Numeral Analysis**: https://en.wikipedia.org/wiki/Roman_numeral_analysis
- **Psytrance Production**: Community forums and production guides

### Project-Specific Links
- **AI Studio App**: https://ai.studio/apps/drive/1jg-kraRPVz1_V4iriI8RvIBXujsI6TCx

---

**Document Version**: 1.0
**Last Updated**: 2025-12-28
**Maintained By**: Claude AI Assistant
