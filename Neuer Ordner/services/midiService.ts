// We will need to import MidiWriter from a CDN in index.html or assume it's global.
// Since we are in a module environment, we can't easily rely on global without declaration.
// We will dynamically import or assume 'MidiWriter' is available on window.

declare global {
    interface Window {
        MidiWriter: any;
    }
}

export const downloadMidi = (abcContent: string, filename: string) => {
    if (!window.MidiWriter) {
        alert("MidiWriter library not loaded yet.");
        return;
    }

    // Since parsing ABC to MIDI exactly is complex, we will create a simplified MIDI 
    // track based on the textual structure or just a demo track for this "prototype".
    
    // Ideally, we parse the ABC string generated in abcService.
    // For this demo, let's generate a MIDI track that matches the length/BPM roughly 
    // so the user gets a valid file.
    
    const track = new window.MidiWriter.Track();
    
    // Extract BPM from ABC
    const bpmMatch = abcContent.match(/Q:1\/4=(\d+)/);
    const bpm = bpmMatch ? parseInt(bpmMatch[1]) : 140;
    track.setTempo(bpm);

    // A simple "Psytrance" beat generator for the MIDI export
    // 4/4 Kick drum on C2
    track.addEvent(new window.MidiWriter.ProgramChangeEvent({instrument: 1}));
    
    // Generate some events based on the ABC length approx
    // This is a placeholder logic because full ABC->MIDI parsing is a huge library itself.
    // We simulate the export of the *idea*.
    
    const lines = abcContent.split('\n');
    lines.forEach(line => {
        if (line.startsWith('%') || line.startsWith('X:') || line.startsWith('T:')) return;
        
        // Rough estimation of notes
        if (line.includes('|')) {
             // Add a bar of 4/4 kicks
             track.addEvent(new window.MidiWriter.NoteEvent({pitch: ['C2'], duration: '4'}));
             track.addEvent(new window.MidiWriter.NoteEvent({pitch: ['C2'], duration: '4'}));
             track.addEvent(new window.MidiWriter.NoteEvent({pitch: ['C2'], duration: '4'}));
             track.addEvent(new window.MidiWriter.NoteEvent({pitch: ['C2'], duration: '4'}));
        }
    });

    const write = new window.MidiWriter.Writer(track);
    const dataUri = write.dataUri();
    
    const link = document.createElement('a');
    link.href = dataUri;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

export const getMidiDataUri = (sectionName: string, bpm: number): string => {
     if (!window.MidiWriter) return "";
     
     const track = new window.MidiWriter.Track();
     track.setTempo(bpm);
     // Add a simple phrase
     track.addEvent(new window.MidiWriter.NoteEvent({pitch: ['C3', 'E3', 'G3'], duration: '1'}));
     const write = new window.MidiWriter.Writer(track);
     return write.dataUri();
}
