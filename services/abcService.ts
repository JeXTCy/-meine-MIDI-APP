import { Section } from '../types';
import { getScaleType } from '../utils/musicTheory';

export const generateAbc = (arrangement: Section[], bpm: number, key: string, title: string = "AI Psytrance Track"): string => {
    const scaleType = getScaleType(key);
    
    // Simplistic mapping for ABC Key signature
    // e.g. "F# Minor" -> "F#m", "C Major" -> "C"
    let abcKey = key.replace(" Major", "").replace(" Minor", "m");
    // Phrygian/etc usually handled by specifying the root and accidentals manually in advanced ABC, 
    // but for Tone.js/MidiWriter basic support, we'll map to nearest Major/Minor or just root.
    if (abcKey.includes('Phrygian') || abcKey.includes('Locrian')) {
        // Fallback: Strip mode, treat as Major (ABC handles modes if formatted correctly like 'K:E phrygian', 
        // but simpler players might struggle). Let's try standard notation.
        // Actually, standard ABC supports "K:E phrygian"
        abcKey = abcKey.toLowerCase(); // abc expects "K:C major" or "K:A minor" style often
    }

    let abc = `X:1
T:${title}
M:4/4
L:1/4
Q:1/4=${bpm}
K:${abcKey}
`;

    arrangement.forEach(section => {
        abc += `\n% Section: ${section.name} (Energy: ${section.energy}/10)\n`;
        
        // Generate notes based on chords.
        // In a real app, this would be complex arpeggios. 
        // Here we represent the structure with root notes/chords.
        
        // We distribute the bars across the chords in the section.
        const barsPerChord = Math.max(1, Math.floor(section.bars / section.chords.length));
        const remainingBars = section.bars % section.chords.length;

        section.chords.forEach((chord, idx) => {
            // Duration in quarter notes (L:1/4). 1 bar = 4 quarter notes.
            const duration = (barsPerChord * 4) + (idx === section.chords.length - 1 ? remainingBars * 4 : 0);
            
            // To make it playable/visualizable, we'll just put the chord symbol in quotes
            // and a hold note.
            // Example: "i"[E]16
            // Note: Roman numerals need to be translated to actual notes for proper playback if the player doesn't support chords.
            // For this demo, we generate a simple bass rhythm on the root note implied by the roman numeral (abstractly).
            
            // Simplified: Just text representation for now in the notation body 
            // mixed with rhythmic spacers.
            
            // Pattern based on energy:
            // High Energy: 1/4 notes (Kicks)
            // Low Energy: Whole notes (Pads)
            
            const rootDummy = "C"; // We don't calculate exact pitch transposition here to save complexity in this demo
            
            abc += `"${chord}"`; // Chord Symbol
            
            if (section.energy > 6) {
                // 1/4 note pulse
                for(let i=0; i<duration; i++) {
                   abc += ` ${rootDummy} `; 
                }
            } else {
                // Sustained
                abc += ` [${rootDummy}${duration}] `; 
            }
            abc += " | ";
        });
        abc += "\n";
    });

    return abc;
};
