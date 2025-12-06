import { GENRES, SECTIONS_CONFIG, PRODUCTION_TIPS, ROMAN_NUMERALS } from '../constants';
import { Section, GenreData } from '../types';

// Helper to get random item from array
const getRandom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

// Helper to get scale type from key string (e.g. "C Major" -> "Major")
export const getScaleType = (keyStr: string): string => {
    if (keyStr.includes('Major')) return 'Major';
    if (keyStr.includes('Minor')) return 'Minor';
    if (keyStr.includes('Phrygian')) return 'Phrygian';
    if (keyStr.includes('Locrian')) return 'Locrian';
    if (keyStr.includes('Mixolydian')) return 'Mixolydian';
    if (keyStr.includes('Dorian')) return 'Dorian';
    return 'Minor'; // Default
};

// Generate a chord progression based on scale and energy
export const generateProgression = (scaleType: string, energy: number): string[] => {
    const numerals = ROMAN_NUMERALS[scaleType as keyof typeof ROMAN_NUMERALS] || ROMAN_NUMERALS.Minor;
    
    // Simple logic: Higher energy = simpler, more tonic-focused. Lower energy = more wandering.
    // Psytrance often stays on the root (i) for long periods.
    
    if (energy > 8) {
        // Driving parts mostly stay on root or simple alternations
        return ['i', 'i', 'i', 'VI']; 
    }
    
    const progLength = 4;
    const prog = [];
    
    // Always start with root for stability in trance
    prog.push(numerals[0]); 
    
    for (let i = 1; i < progLength; i++) {
        if (Math.random() > 0.5) {
             prog.push(getRandom(numerals));
        } else {
             // Repeat previous chord often in trance
             prog.push(prog[i-1]);
        }
    }
    
    return prog;
};

export const generateArrangementData = (genre: string, mood: string, lengthVal: number): { 
    arrangement: Section[], 
    bpm: number, 
    key: string 
} => {
    const genreData: GenreData = GENRES[genre] || GENRES['Progressive Psy'];
    
    // Calculate BPM based on genre and mood
    let bpmMin = genreData.bpmRange[0];
    let bpmMax = genreData.bpmRange[1];
    
    if (mood === 'Energetic') bpmMin += 2;
    if (mood === 'Dark') bpmMax -= 2; // Slightly slower, heavier
    
    const bpm = Math.floor(Math.random() * (bpmMax - bpmMin + 1)) + bpmMin;
    
    // Pick Key
    const key = getRandom(genreData.keys);
    
    // Pick Structure
    let structureTemplate = getRandom(genreData.structures);
    
    // Adjust structure based on length slider (2-12)
    // 5 is "standard" (~6-7 mins). 
    // Less = remove sections. More = duplicate middle sections.
    let finalStructureNames = [...structureTemplate];
    
    if (lengthVal < 4) {
        // Short: Remove breakdowns or second drops
        finalStructureNames = finalStructureNames.filter(s => !s.includes('Break') && !s.includes('2'));
    } else if (lengthVal > 7) {
        // Long: Duplicate the main "meat" (Drop/Verse/Build)
        const coreIndex = Math.floor(finalStructureNames.length / 2);
        const corePart = finalStructureNames.slice(coreIndex - 1, coreIndex + 2);
        finalStructureNames.splice(coreIndex, 0, ...corePart);
    }

    // Build Sections
    const arrangement: Section[] = finalStructureNames.map((name, index) => {
        // Find config or match partial string
        let configKey = Object.keys(SECTIONS_CONFIG).find(k => name.includes(k)) || 'Default';
        const config = SECTIONS_CONFIG[configKey];
        
        // Bars calculation: Scale slightly by length slider
        let bars = config.defaultBars;
        if (lengthVal > 8 && bars >= 16) bars *= 2; // Extended mixes
        
        // Energy drift by mood
        let energy = config.energy;
        if (mood === 'Energetic') energy = Math.min(10, energy + 1);
        if (mood === 'Hypnotic') energy = Math.max(1, energy - 1);

        const scaleType = getScaleType(key);
        const chords = generateProgression(scaleType, energy);
        
        // Pick instruments based on energy threshold
        // Higher energy = more instruments from the list
        const numInstruments = Math.max(1, Math.ceil(energy / 2.5));
        const shuffledInst = [...genreData.instruments].sort(() => 0.5 - Math.random());
        const selectedInst = shuffledInst.slice(0, numInstruments);

        return {
            id: `sec_${index}_${Date.now()}`,
            name: name,
            bars: bars,
            energy: energy,
            color: config.color,
            chords: chords,
            instruments: selectedInst,
            tip: getRandom(PRODUCTION_TIPS),
            key: key
        };
    });

    return { arrangement, bpm, key };
};

export const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
};

export const calculateTotalDuration = (arrangement: Section[], bpm: number): number => {
    let totalBars = arrangement.reduce((sum, sec) => sum + sec.bars, 0);
    // 4/4 time signature: 4 beats per bar
    // Seconds per beat = 60 / BPM
    // Total seconds = totalBars * 4 * (60 / BPM)
    return Math.floor(totalBars * 4 * (60 / bpm));
};
