# CLAUDE.md - AI Assistant Guide

This document provides comprehensive information about the **AI Arranger - Psytrance Edition** codebase for AI assistants working on this project.

## Project Overview

**AI Arranger - Psytrance Edition** is a client-side AI-powered music arrangement tool specialized in Psytrance subgenres. It generates song structures, chord progressions, and exports MIDI & ABC notation.

- **Type**: Web Application (React SPA)
- **Purpose**: Music production assistant for Psytrance artists
- **Deployment**: Client-side only (no backend required)
- **AI Integration**: Google Gemini API (via `@google/genai`) for chatbot assistance
- **Package name**: `copy-of-ai-arranger---psytrance-edition`

## Tech Stack

### Core Technologies
- **React**: v19.2.0 (functional components & hooks only)
- **TypeScript**: v5.8.2
- **Vite**: v6.2.0 (build tool & dev server)
- **Node.js**: Required for development

### Key Dependencies
- **tone**: v15.1.22 - imported as ES module in `EditorView.tsx` for audio playback; also available via `aistudiocdn.com` importmap
- **@google/genai**: latest - Google Gemini AI integration (loaded via `esm.run` importmap)
- **MidiWriter**: Loaded dynamically via CDN script in `App.tsx` — MIDI file generation
- **Tailwind CSS**: Loaded via CDN script in `index.html`

### Development Tools
- **@vitejs/plugin-react**: v5.0.0 - React plugin for Vite
- **@types/node**: v22.14.0 - Node.js type definitions

## Project Structure

```
-meine-MIDI-APP/
├── components/                          # React components
│   ├── ArrangerView.tsx                # Main arrangement interface
│   ├── EditorView.tsx                  # ABC notation editor with audio playback
│   ├── ChatBot.tsx                     # AI chatbot overlay (Gemini-powered)
│   └── Tooltip.tsx                     # Reusable hover tooltip component
├── services/                            # Business logic services
│   ├── midiService.ts                  # MIDI file generation & export
│   └── abcService.ts                   # ABC notation generation
├── utils/                               # Utility functions
│   └── musicTheory.ts                  # Music theory calculations & generators
├── Neuer Ordner/                        # Mirror copy of entire codebase (ignore for dev)
├── App.tsx                              # Main application component
├── index.tsx                            # React entry point
├── types.ts                             # TypeScript type definitions
├── constants.ts                         # Genre data, section configs, chord progressions
├── vite.config.ts                       # Vite configuration
├── tsconfig.json                        # TypeScript configuration
├── package.json                         # Dependencies & scripts
├── index.html                           # HTML entry point with CDN scripts & importmap
├── metadata.json                        # App metadata (name + permissions)
├── README.md                            # Basic setup instructions
├── LICENSE.txt                          # License information
├── AI Arranger Generator.html           # Standalone HTML prototype
├── AI Arranger Generator GPT 5.html    # Standalone HTML prototype (GPT 5 variant)
├── AI Arranger Generator gemini-3-pro.html  # Standalone HTML prototype (Gemini variant)
├── BEAT-Hi-Hat_Generator.html           # Standalone beat/hi-hat generator
├── Hi-Hat MIDI Generator.htm           # Standalone hi-hat MIDI generator
├── abc_midi_generator_akkorde_mpe_drum_mapping_upgrade.html  # Standalone ABC/MIDI tool
├── index (5).html                       # Additional standalone HTML artifact
├── copy-of-ai-arranger---psytrance-edition.zip  # Source archive
└── midi.zip                             # MIDI file archive
```

> **Note**: The standalone `.html` and `.htm` files are self-contained artifacts/prototypes not part of the React app build. The `Neuer Ordner/` directory contains a full mirror of the codebase structure and should be ignored during development.

## Key Files Deep Dive

### `types.ts`
Defines all TypeScript interfaces and enums:
- `View`: Enum with `ARRANGER` and `EDITOR` values
- `GenreData`: Genre configuration (`bpmRange`, `description`, `structures`, `instruments`, `keys`)
- `SectionConfig`: Section UI properties (`color` Tailwind gradient, `energy` 1-10, `defaultBars`, `description`)
- `Section`: Individual arrangement section data (`id`, `name`, `bars`, `energy`, `color`, `chords`, `instruments`, `tip`, `key`)
- `AppState`: Global application state (`genre`, `mood`, `length`, `bpm`, `key`, `scale`, `arrangement`, `activeSectionIndex`, `abcContent`, `isPlaying`)
- `KeyData`: Musical key info (`root`, `scaleType`, `accidentals`)

### `constants.ts`
Contains all static configuration data:
- `GENRES`: 8 Psytrance subgenres — Goa Trance, Full-On, Dark Psy, Forest, Progressive Psy, Hi-Tech, Twilight, Suomi
- `SECTIONS_CONFIG`: 12 section type entries (Intro, Atmosphere, Verse, Bass Intro, Build, Drop, Drop (Climax), Chorus, Breakdown, Break, Outro, Default)
- `PRODUCTION_TIPS`: 10 German-language music production tips (shown as per-section tips)
- `ROMAN_NUMERALS`: Chord progressions for Major, Minor, Phrygian, Locrian, Mixolydian, Dorian scales
- `MOODS`: 4 options — Energetic, Dark, Hypnotic, Euphoric

### `utils/musicTheory.ts`
Core music theory algorithms:
- `getScaleType(keyStr)`: Extracts scale type from key string (e.g. `"Phrygian E"` → `"Phrygian"`); defaults to `"Minor"`
- `generateProgression(scaleType, energy)`: Generates 4-chord Roman numeral progression; energy > 8 locks to driving root vamp (`['i','i','i','VI']`)
- `generateArrangementData(genre, mood, lengthVal)`: Main generator — returns `{ arrangement, bpm, key }`; adjusts BPM by mood, picks structure template, scales section bars and energy by length slider (2–12)
- `formatTime(seconds)`: Formats seconds as `"M:SS"`
- `calculateTotalDuration(arrangement, bpm)`: Returns total track duration in seconds based on 4/4 time

### `services/midiService.ts`
MIDI export functionality using the globally loaded `window.MidiWriter`:
- `downloadMidi(abcContent, filename)`: Parses BPM from ABC header (`Q:1/4=...`), generates a simplified kick-pattern MIDI track, downloads as `.mid` file. **Not a full ABC→MIDI parser.**
- `getMidiDataUri(sectionName, bpm)`: Generates a data URI with a C major triad phrase for drag-and-drop MIDI export from the timeline
- Declares `window.MidiWriter: any` globally since MidiWriter is CDN-loaded

### `services/abcService.ts`
ABC notation generation:
- `generateAbc(arrangement, bpm, key, title?)`: Converts arrangement sections to ABC notation
  - Builds header: `X:1`, `T:`, `M:4/4`, `L:1/4`, `Q:1/4={bpm}`, `K:{key}`
  - Per section: emits chord symbols as annotations; high energy (> 6) → quarter-note pulse (`C C C...`), low energy → sustained whole note (`[C{n}]`)
  - Modal keys (Phrygian, Locrian) are lowercased for ABC compatibility
  - Root note is always `C` (pitch transposition not implemented)

### `components/ArrangerView.tsx`
Main arrangement interface:
- Controls panel: genre select, mood (Stimmung) select, length range slider (2–12), Generate button
- Timeline: horizontal scrollable strip of section blocks; width proportional to bar count (`bars * 8`px, min 140px); click to select, drag for MIDI export
- Summary panel: shows Dauer (duration), BPM, Key, "Open in Editor" and "Export Text Summary" buttons
- Detail panel: shows selected section's instruments, chord progression, and a production tip
- Handlers: `handleGenerate`, `handleSectionClick`, `handleDragStart`, `copyToClipboard`

### `components/EditorView.tsx`
ABC notation text editor with basic audio preview:
- **Audio playback IS implemented** using Tone.js: `PolySynth` (sawtooth oscillator) + `MembraneSynth` (kick) scheduled via `Tone.Transport`
- Parses BPM from ABC content on mount (`Q:1/4=...` regex)
- Playback is rudimentary — triggers kick on every beat and offbeat synth; not a full ABC parser
- Toolbar: back button, "Load Example", "Clear"
- Bottom bar: play/stop toggle, BPM range slider (60–240), MIDI download button
- Imports Tone.js as ES module: `import * as Tone from 'tone'`
- Contains a hardcoded `EXAMPLE_ABC` snippet in F# minor at 145 BPM

### `components/ChatBot.tsx`
Floating AI chatbot overlay:
- Uses `@google/genai` `GoogleGenAI` client with `process.env.API_KEY`
- Model: **`gemini-3-pro-preview`**
- Initializes a persistent chat session (`ai.chats.create(...)`) with a Psytrance-focused system instruction
- Fixed bottom-right position (`fixed bottom-6 right-6 z-50`), animated open/close with scale/opacity transitions
- Enter key submits messages; loading state shows three bouncing dots
- Chat session is lazily initialized on first open

### `components/Tooltip.tsx`
Simple CSS hover tooltip:
- Props: `content` (string), `children`, `position` (`'top'` | `'bottom'`, defaults `'top'`), `className` (defaults `"w-full"`)
- Uses Tailwind `group`/`group-hover:block` pattern
- Arrow rendered with CSS border trick

### `App.tsx`
Root component:
- Dynamically appends CDN `<script>` tags for **MidiWriter** and **Tone.js** via `loadScripts()` on mount (runs once via `useEffect`)
- Manages view state (`View.ARRANGER` / `View.EDITOR`) and global `AppState`
- Default state: genre `'Goa Trance'`, mood `'Energetic'`, length `5`, BPM `145`, key `'Phrygian E'`, scale `'Phrygian'`
- Renders: header (logo + nav tabs), main content area (`ArrangerView` or `EditorView`), footer, `<ChatBot />` overlay
- `switchToEditor` callback updates `abcContent` in state and switches view

### `index.tsx`
Standard React 19 entry point — mounts `<App />` into `#root` with `React.StrictMode`. Throws if root element is not found.

## Configuration Files

### `index.html`
- Language: `lang="de"`, `class="dark"`
- Tailwind CSS loaded from CDN (`https://cdn.tailwindcss.com`) with custom config:
  - Extended gray palette: `gray-850`, `gray-900`, `gray-950`
  - Extended mono font stack
- Material Icons from Google Fonts CDN
- Custom CSS: dark scrollbar, `.range-slider` thumb styling (pink, 16px circle)
- **ES importmap** maps modules to CDN:
  - `"react"` → `https://aistudiocdn.com/react@^19.2.0`
  - `"react-dom/"` → `https://aistudiocdn.com/react-dom@^19.2.0/`
  - `"react/"` → `https://aistudiocdn.com/react@^19.2.0/`
  - `"tone"` → `https://aistudiocdn.com/tone@^15.1.22`
  - `"@google/genai"` → `https://esm.run/@google/genai`
- Entry: `<script type="module" src="/index.tsx"></script>`

### `vite.config.ts`
- **Server**: port 3000, host `0.0.0.0`
- **Plugins**: `@vitejs/plugin-react`
- **Define**: exposes `GEMINI_API_KEY` env var as both `process.env.API_KEY` and `process.env.GEMINI_API_KEY`
- **Resolve alias**: `@/` → project root (`.`)

### `tsconfig.json`
- **Target**: ES2022
- **Module**: ESNext with bundler module resolution
- **JSX**: react-jsx (React 17+ transform)
- **Extras**: `experimentalDecorators: true`, `allowJs: true`, `allowImportingTsExtensions: true`, `noEmit: true`
- **Strict**: `skipLibCheck: true`, `isolatedModules: true`, `moduleDetection: "force"`
- **Path alias**: `@/*` → `./*`

### `.gitignore`
Ignores: `node_modules/`, `dist/`, `dist-ssr/`, `*.log`, `*.local`, `.vscode/`, `.idea/`

### `metadata.json`
- `name`: `"Copy of AI Arranger - Psytrance Edition"`
- `description`: German-language description of the app
- `requestFramePermissions`: `[]`

## Development Workflow

### Setup
```bash
# Install dependencies
npm install

# Create .env.local with Gemini API key
echo "GEMINI_API_KEY=your_key_here" > .env.local

# Run development server (http://localhost:3000)
npm run dev
```

### Build & Preview
```bash
npm run build     # Production build
npm run preview   # Preview production build
```

### Common Development Tasks

1. **Adding a New Genre**: Update `GENRES` in `constants.ts` — requires `bpmRange`, `description`, `structures[][]`, `instruments[]`, `keys[]`

2. **Adding a New Section Type**: Add an entry to `SECTIONS_CONFIG` in `constants.ts` — requires `color` (Tailwind gradient classes), `energy` (1–10), `defaultBars`, `description` (German)

3. **Modifying Music Theory Logic**: Edit `utils/musicTheory.ts` — key functions: `generateProgression()`, `generateArrangementData()`

4. **Updating UI Components**: Follow existing Tailwind class patterns; dark theme only; use Material Icons for icons

## Code Conventions

### TypeScript
- Avoid `any` except for external CDN libraries (e.g., `window.MidiWriter`)
- Use `React.FC<Props>` for all functional components
- Hooks: `useState`, `useEffect`, `useRef` — no class components
- Prefer `interface` for object shapes, `type` for unions/intersections

### React Patterns
- Local state with `useState`; lifted state (`AppState`) passed as props to child views
- Always define `interface Props` for component props
- Event handlers prefixed with `handle` (e.g., `handleGenerate`, `handleSectionClick`)
- `useRef` for DOM access and mutable values

### File Organization
- One component per file; filename matches component name (PascalCase)
- Services in `services/`, utilities in `utils/`, components in `components/`
- No barrel exports — import directly from file paths

### Naming Conventions
- Components: PascalCase (`ArrangerView`, `ChatBot`)
- Functions: camelCase (`generateArrangementData`, `handleGenerate`)
- Constants: UPPER_SNAKE_CASE (`GENRES`, `SECTIONS_CONFIG`, `ROMAN_NUMERALS`)
- Interfaces: PascalCase (`AppState`, `Section`, `GenreData`)
- Enum values: UPPER_CASE (`View.ARRANGER`, `View.EDITOR`)

### Styling
- Tailwind CSS utility classes exclusively (no custom CSS files aside from `index.html` inline styles)
- Color palette:
  - Background: `bg-gray-950`, `bg-gray-900`, `bg-gray-800`
  - Borders: `border-gray-800`, `border-gray-700`
  - Text: `text-white`, `text-gray-400`, `text-purple-400`
  - Accents: `pink-500`/`pink-600`, `purple-600`
- Mobile-first with `md:` and `lg:` breakpoints
- Dark mode is the default and only theme (`class="dark"` on `<html>`)

### Comments
- **German**: User-facing strings, production tips (`PRODUCTION_TIPS`), section/genre `description` fields
- **English**: All code comments
- Inline comments used sparingly; prefer self-documenting code
- No `console.log` in production paths (use `console.error` for error boundaries only)

## Musical Concepts

### Psytrance Subgenres
| Genre | BPM Range | Key Characteristics |
|-------|-----------|---------------------|
| Goa Trance | 130–150 | Melodic, hypnotic, Phrygian/oriental scales |
| Full-On | 140–148 | Energetic, rolling basslines |
| Dark Psy | 150–165 | Dark, fast, atmospheric, Locrian |
| Forest | 145–150 | Organic, tribal, deep |
| Progressive Psy | 128–138 | Groovy, minimal |
| Hi-Tech | 160–200 | Extremely fast, technical, chaotic |
| Twilight | 145–148 | Between Dark Psy and Full-On |
| Suomi | 135–150 | Humorous, funky, Mixolydian/Dorian |

### Section Types & Energy Levels
| Section | Energy | Default Bars | Description |
|---------|--------|--------------|-------------|
| Intro | 2 | 8 | Einführung der Atmosphäre |
| Atmosphere | 3 | 16 | Aufbau der Stimmung |
| Verse | 4 | 16 | Thematische Entwicklung |
| Bass Intro | 5 | 16 | Einführung Bassline |
| Build | 8 | 8 | Spannungsaufbau (Riser, Snare Rolls) |
| Drop | 10 | 16 | Hauptereignis, volle Energie |
| Drop (Climax) | 10 | 32 | Absoluter Höhepunkt |
| Chorus | 9 | 16 | Melodischer Hauptteil |
| Breakdown | 3 | 8 | Entspannung, Filter zu |
| Break | 2 | 8 | Stille vor dem Sturm |
| Outro | 1 | 16 | Ausklang, DJ-freundlich |
| Default | 5 | 16 | Standard Sektion (fallback) |

### Scale Types Supported
- Standard: Major, Minor
- Modes: Phrygian, Locrian, Mixolydian, Dorian
- Each maps to a `ROMAN_NUMERALS` entry for chord progression generation

## Environment Variables

Create `.env.local` in project root:
```env
GEMINI_API_KEY=your_google_gemini_api_key_here
```

Exposed at build time as `process.env.API_KEY` and `process.env.GEMINI_API_KEY` via `vite.config.ts`. Used in `ChatBot.tsx` (`process.env.API_KEY`).

## External Dependencies (CDN)

**Dynamically injected by `App.tsx` at runtime:**
- **MidiWriter**: `https://cdn.jsdelivr.net/npm/midi-writer-js@2.1.4/browser.min.js` → `window.MidiWriter`
- **Tone.js** (backup CDN load): `https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.49/Tone.js`

**Loaded via ES importmap in `index.html` (for module resolution):**
- `react`, `react-dom/`, `react/` → `https://aistudiocdn.com/react@^19.2.0`
- `tone` → `https://aistudiocdn.com/tone@^15.1.22`
- `@google/genai` → `https://esm.run/@google/genai`

**Loaded via `<link>` / `<script>` tags in `index.html`:**
- **Tailwind CSS**: `https://cdn.tailwindcss.com`
- **Material Icons**: Google Fonts CDN

## Known Limitations & TODOs

### Current Limitations
1. **MIDI Export**: Simplified — generates a basic kick pattern, not a true ABC→MIDI parser
2. **Audio Playback**: Partially implemented in `EditorView`; only produces kick + offbeat bass regardless of ABC note content
3. **No State Persistence**: `AppState` resets on page reload (no localStorage)
4. **No User Auth**: Fully client-side, no accounts
5. **ABC Key Modes**: Phrygian/Locrian keys are lowercased in ABC output; complex modal handling may not work in all ABC players
6. **Root Note in ABC**: Always generates `C` as root note — no actual pitch transposition implemented in `abcService.ts`

### Potential Improvements
- Implement full ABC→MIDI conversion (use `abcjs` library)
- Implement proper ABC playback (parse note events, not just bar counts)
- Add local storage for `AppState` persistence
- Implement actual pitch transposition in `abcService.ts`
- Add custom section creation UI
- Export to DAW-specific project formats
- Lazy load `EditorView` to reduce initial bundle impact

## Git Workflow

### Branch Naming
- AI feature branches follow pattern: `claude/claude-md-<session-id>-<suffix>`
- Always develop on the designated Claude branch
- Main branch: `master`

### Commit Message Format
```
<type>: <description>
```
Types: `feat`, `fix`, `docs`, `refactor`, `style`, `chore`

Examples:
- `feat: Add new Forest genre presets`
- `fix: Correct BPM calculation in Dark Psy`
- `docs: Update CLAUDE.md with current codebase state`
- `refactor: Simplify chord progression logic`

### Common Git Operations
```bash
git status
git checkout -b claude/feature-name
git add <specific-files>
git commit -m "feat: Add new feature"
git push -u origin claude/feature-name
git fetch origin
```

## Testing Guidelines

### Manual Testing Checklist
1. **Generate Arrangement**: Test all 8 genre × 4 mood combinations
2. **Section Interactions**: Click each section block, verify detail panel updates
3. **Length Slider**: Test min (2), mid (5), max (12) — verify structure length changes
4. **ABC Editor**: Switch views, verify ABC content carries over; test Load Example and Clear
5. **Audio Playback**: Click play in EditorView, verify kick sound after browser grants audio
6. **MIDI Export**: Use "MIDI" button in EditorView; drag a section from timeline; verify file downloads
7. **Text Export**: "Export Text Summary" — verify clipboard content
8. **ChatBot**: Open chatbot, send a message, verify Gemini response
9. **Responsive Design**: Test on mobile (≤768px) and desktop viewports

### Browser Compatibility
- **Chrome/Edge**: Primary target
- **Firefox**: Should work; verify Web Audio API behavior
- **Safari**: Audio context requires user gesture; test play button interaction

## Performance Considerations

### Bundle Size
- React 19 is ~130KB minified; loaded from importmap CDN
- External CDN scripts (MidiWriter, Tone.js) loaded async after mount via `loadScripts()`

### Runtime Performance
- Arrangement generation: < 100ms typical
- ABC generation: synchronous; consider debouncing if triggered on keypress
- MIDI generation: O(n) with bar count

## Troubleshooting

### Common Issues

**Issue**: "MidiWriter library not loaded yet" alert
- **Cause**: CDN script injection in `App.tsx` hasn't finished loading
- **Fix**: Wait a few seconds after page load before clicking MIDI export

**Issue**: ChatBot shows "Error: Could not connect to AI service"
- **Cause**: `.env.local` missing or `GEMINI_API_KEY` not set correctly
- **Fix**: Create `.env.local` with `GEMINI_API_KEY=your_key`; restart dev server

**Issue**: TypeScript path alias errors (`@/` imports)
- **Cause**: `tsconfig.json` and `vite.config.ts` alias config mismatch
- **Fix**: Both must resolve `@/` to project root (`./`)

**Issue**: Tailwind classes not applying
- **Cause**: CDN script blocked or class names incorrect
- **Fix**: Check browser console; verify `https://cdn.tailwindcss.com` loads in Network tab

**Issue**: Tone.js audio does not play
- **Cause**: Browser blocks audio context before user gesture
- **Fix**: Audio context is started correctly with `await Tone.start()` inside `handlePlay` — ensure it is called from a direct click event

## AI Assistant Best Practices

### When Making Changes
1. **Always read files first** before editing — never assume file contents
2. **Preserve TypeScript type safety** — do not widen types to `any` without good reason
3. **Match existing patterns** — follow code conventions documented here
4. **Do not create new files** unless strictly necessary; prefer editing existing ones
5. **Do not add unused imports** — TypeScript will surface them
6. **Keep CLAUDE.md current** — update this file when making structural changes

### Code Review Checklist
- [ ] TypeScript types are explicit and correct
- [ ] Component props have defined `interface Props`
- [ ] Tailwind classes follow project color scheme
- [ ] Function names are camelCase; constants are UPPER_SNAKE_CASE
- [ ] No `console.log` in production paths
- [ ] User-facing strings in German; code comments in English
- [ ] No unused imports or variables
- [ ] No new files created unnecessarily

### Communication Style
- Be concise and technical
- Reference file paths with line numbers (e.g., `App.tsx:9`)
- Explain music theory concepts when relevant
- Suggest alternatives when proposing architectural changes

## Resources

### Official Documentation
- **React**: https://react.dev/
- **TypeScript**: https://www.typescriptlang.org/
- **Vite**: https://vitejs.dev/
- **Tone.js**: https://tonejs.github.io/
- **Tailwind CSS**: https://tailwindcss.com/
- **Google Gemini**: https://ai.google.dev/
- **ABC Notation**: http://abcnotation.com/

### Project-Specific Links
- **AI Studio App**: https://ai.studio/apps/drive/1jg-kraRPVz1_V4iriI8RvIBXujsI6TCx

---

**Document Version**: 2.0
**Last Updated**: 2026-02-18
**Maintained By**: Claude AI Assistant
