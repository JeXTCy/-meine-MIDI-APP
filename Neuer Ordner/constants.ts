import { GenreData, SectionConfig } from './types';

export const GENRES: Record<string, GenreData> = {
    'Goa Trance': {
        bpmRange: [130, 150],
        description: 'Melodisch, hypnotisch, orientalische Skalen (Phrygian)',
        structures: [
            ['Intro', 'Build', 'Drop', 'Breakdown', 'Build', 'Drop (Climax)', 'Outro'],
            ['Intro', 'Melody Intro', 'Build', 'Goa Loop', 'Break', 'Main Melody', 'Outro']
        ],
        instruments: ['TB-303 Acid', 'Sitar Synth', 'Arpeggiated Saw', 'Ethnic Pads', 'Tabla Percussion'],
        keys: ['Phrygian E', 'Phrygian F', 'Phrygian G', 'D Minor', 'A Minor']
    },
    'Full-On': {
        bpmRange: [140, 148],
        description: 'Energetisch, treibende Rolling Basslines',
        structures: [
            ['Intro', 'Bass Intro', 'Build', 'Full Power', 'Break', 'Melodic Drop', 'Outro'],
            ['DJ Intro', 'Verse', 'Build', 'Drop 1', 'Bridge', 'Drop 2', 'Outro']
        ],
        instruments: ['Rolling Bass', 'FM Leads', 'Squuelchy FX', 'Vocal Stabs', 'Kick 909 Modified'],
        keys: ['F# Minor', 'G Minor', 'A Minor', 'F Minor']
    },
    'Dark Psy': {
        bpmRange: [150, 165],
        description: 'Düster, schnell, atmosphärisch, mechanisch',
        structures: [
            ['Atmosphere', 'Creepy Intro', 'Fast Drop', 'Glitch Break', 'Insanity', 'Fade Out']
        ],
        instruments: ['Granular FX', 'FM Bass', 'Horror Pads', 'Glitch Seq', 'Machine Noises'],
        keys: ['Locrian E', 'Phrygian F', 'D# Minor']
    },
    'Forest': {
        bpmRange: [145, 150],
        description: 'Organisch, waldartig, tief, tribal',
        structures: [
            ['Forest Ambience', 'Tribal Intro', 'Deep Bass', 'Swamp Section', 'Organic Break', 'Mossy Drop', 'Outro']
        ],
        instruments: ['Modular Bloops', 'Organic Percussion', 'Deep Kick', 'Forest Ambience', 'Woodblocks'],
        keys: ['F Minor', 'E Minor', 'G# Minor']
    },
    'Progressive Psy': {
        bpmRange: [128, 138],
        description: 'Groovy, minimal, aufgeräumt',
        structures: [
            ['Intro', 'Groove Start', 'Atmosphere', 'Build', 'Drop', 'Main Theme', 'Outro'],
            ['Intro (Long)', 'Bassline Entry', 'Progression 1', 'Break', 'Progression 2', 'Outro']
        ],
        instruments: ['Offbeat Bass', 'Pluck Synth', 'Clean Kick', 'Tech FX', 'Atmospheric Pads'],
        keys: ['A Minor', 'G Minor', 'E Minor', 'B Minor']
    },
    'Hi-Tech': {
        bpmRange: [160, 200],
        description: 'Extrem schnell, technisch, chaotisch',
        structures: [
            ['Intro', 'Chaos Start', 'Speed Section', 'Glitch Break', 'Warp Speed', 'Outro']
        ],
        instruments: ['Laser FX', 'Super Fast Bass', 'Random Arps', 'Quantum Noises'],
        keys: ['F Minor', 'F# Minor', 'G Minor']
    },
    'Twilight': {
        bpmRange: [145, 148],
        description: 'Zwischen Dark und Full-On',
        structures: [
            ['Intro', 'Dark Groove', 'Build', 'Power Drop', 'Twisted Break', 'Finale', 'Outro']
        ],
        instruments: ['Distorted Leads', 'Night Bass', 'Twilight Pads', 'Metallic FX'],
        keys: ['F# Minor', 'G# Minor']
    },
    'Suomi': {
        bpmRange: [135, 150],
        description: 'Humorvoll, funky, weird, "Spugedelic"',
        structures: [
            ['Weird Intro', 'Funky Bass', 'Crazy Melodies', 'Confusion Break', 'Bounce', 'Outro']
        ],
        instruments: ['Chip Tune Synths', 'Guitar Samples', 'Weird Vocals', 'Slap Bass'],
        keys: ['C Major', 'A Mixolydian', 'D Dorian']
    }
};

export const SECTIONS_CONFIG: Record<string, SectionConfig> = {
    'Intro': { color: 'from-blue-900 to-blue-800', energy: 2, defaultBars: 8, description: 'Einführung der Atmosphäre' },
    'Atmosphere': { color: 'from-indigo-900 to-purple-900', energy: 3, defaultBars: 16, description: 'Aufbau der Stimmung' },
    'Verse': { color: 'from-blue-700 to-indigo-700', energy: 4, defaultBars: 16, description: 'Thematische Entwicklung' },
    'Bass Intro': { color: 'from-blue-800 to-purple-800', energy: 5, defaultBars: 16, description: 'Einführung Bassline' },
    'Build': { color: 'from-orange-700 to-red-600', energy: 8, defaultBars: 8, description: 'Spannungsaufbau (Riser, Snare Rolls)' },
    'Drop': { color: 'from-pink-600 to-purple-600', energy: 10, defaultBars: 16, description: 'Hauptereignis, volle Energie' },
    'Drop (Climax)': { color: 'from-pink-500 to-rose-500', energy: 10, defaultBars: 32, description: 'Absoluter Höhepunkt' },
    'Chorus': { color: 'from-purple-600 to-pink-600', energy: 9, defaultBars: 16, description: 'Melodischer Hauptteil' },
    'Breakdown': { color: 'from-teal-800 to-blue-900', energy: 3, defaultBars: 8, description: 'Entspannung, Filter zu' },
    'Break': { color: 'from-teal-900 to-cyan-900', energy: 2, defaultBars: 8, description: 'Stille vor dem Sturm' },
    'Outro': { color: 'from-gray-800 to-gray-900', energy: 1, defaultBars: 16, description: 'Ausklang, DJ-freundlich' },
    // Fallbacks
    'Default': { color: 'from-gray-700 to-gray-600', energy: 5, defaultBars: 16, description: 'Standard Sektion' }
};

export const PRODUCTION_TIPS = [
    "Nutze Sidechain-Kompression auf dem Bass, getriggert durch die Kick.",
    "Automatisiere Filter-Cutoffs bei Übergängen.",
    "Füge Riser und White Noise Sweeps im Build-Up hinzu.",
    "Experimentiere mit Polyrhythmen in den Arpeggios.",
    "Layere deine Kick mit einem High-Hat Click für mehr Attack.",
    "Nutze Delay mit Feedback > 50% für psychedelische Texturen.",
    "Panne schnelle Hi-Hats leicht links/rechts für Breite.",
    "Ein Reverse-Cymbal vor dem Drop wirkt Wunder.",
    "Lass den Bass im Breakdown komplett weg.",
    "Nutze Distortion auf dem Master-Bus (vorsichtig!) für mehr 'Grit'."
];

export const ROMAN_NUMERALS = {
    Major: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
    Minor: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'],
    Phrygian: ['i', 'II', 'III', 'iv', 'v°', 'VI', 'vii'],
    Locrian: ['i°', 'II', 'iii', 'iv', 'V', 'VI', 'vii'],
    Mixolydian: ['I', 'ii', 'iii°', 'IV', 'v', 'vi', 'VII'],
    Dorian: ['i', 'ii', 'III', 'IV', 'v', 'vi°', 'VII']
};

export const MOODS = ['Energetic', 'Dark', 'Hypnotic', 'Euphoric'];
