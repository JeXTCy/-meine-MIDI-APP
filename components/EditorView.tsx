import React, { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';
import { downloadMidi } from '../services/midiService';
import { AppState } from '../types';
import Tooltip from './Tooltip';

interface Props {
    initialContent: string;
    onBack: () => void;
}

const EXAMPLE_ABC = `X:1
T:Psytrance Demo
M:4/4
L:1/4
Q:1/4=145
K:F#m
"i" [F,,/2F,/2]z/2 [F,,/2F,/2]z/2 [F,,/2F,/2]z/2 [F,,/2F,/2]z/2 | "i" [F,,/2F,/2]z/2 [F,,/2F,/2]z/2 [F,,/2F,/2]z/2 [F,,/2F,/2]z/2 |
"VI" [D,,/2D,/2]z/2 [D,,/2D,/2]z/2 [D,,/2D,/2]z/2 [D,,/2D,/2]z/2 | "V" [C#,,/2C#,/2]z/2 [C#,,/2C#,/2]z/2 [C#,,/2C#,/2]z/2 [C#,,/2C#,/2]z/2 |`;

const EditorView: React.FC<Props> = ({ initialContent, onBack }) => {
    const [content, setContent] = useState(initialContent || EXAMPLE_ABC);
    const [isPlaying, setIsPlaying] = useState(false);
    const [bpm, setBpm] = useState(140);
    
    // Parse BPM from content on load
    useEffect(() => {
        const match = content.match(/Q:1\/4=(\d+)/);
        if (match) setBpm(parseInt(match[1]));
    }, []);

    const handlePlay = async () => {
        if (isPlaying) {
            Tone.Transport.stop();
            Tone.Transport.cancel();
            setIsPlaying(false);
            return;
        }

        await Tone.start();
        Tone.Transport.cancel();
        
        // Simple Synth Setup
        const synth = new Tone.PolySynth(Tone.Synth, {
            oscillator: { type: "sawtooth" },
            envelope: { attack: 0.01, decay: 0.1, sustain: 0.1, release: 1 }
        }).toDestination();
        
        const kick = new Tone.MembraneSynth().toDestination();

        Tone.Transport.bpm.value = bpm;

        // Very rudimentary ABC parser for playback demo
        // In a real app, use abcjs-midi or similar
        const lines = content.split('\n');
        let currentTime = 0;
        const quarterTime = Tone.Time("4n").toSeconds();

        lines.forEach(line => {
            if (line.startsWith('%') || line.startsWith('X:') || line.startsWith('T:') || line.startsWith('K:')) return;
            
            // If line contains bars
            if (line.includes('|')) {
                // Just trigger a kick and bass on every beat for the "feel" of the text
                // This is a visual editor primarily, audio is preview
                const bars = line.split('|').length - 1;
                for(let b=0; b<bars; b++) {
                    for(let q=0; q<4; q++) {
                        Tone.Transport.schedule((time) => {
                            kick.triggerAttackRelease("C1", "8n", time);
                            if (q%2!==0) synth.triggerAttackRelease(["C2"], "8n", time + 0.1); // Offbeat bass
                        }, currentTime + (q * quarterTime));
                    }
                    currentTime += (4 * quarterTime);
                }
            }
        });

        Tone.Transport.start();
        setIsPlaying(true);
        
        // Auto stop hack (approximate)
        setTimeout(() => {
             if(Tone.Transport.state === 'started') {
                 Tone.Transport.stop();
                 setIsPlaying(false);
             }
        }, currentTime * 1000 + 1000);
    };

    return (
        <div className="flex flex-col h-full gap-4 pb-20">
            {/* Toolbar */}
            <div className="bg-gray-900 p-4 rounded-xl border border-gray-800 flex flex-wrap items-center gap-4 justify-between shadow-lg">
                <div className="flex items-center gap-2">
                    <Tooltip content="Return to Arranger View" position="bottom" className="w-auto">
                        <button onClick={onBack} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition">
                            <span className="material-icons">arrow_back</span>
                        </button>
                    </Tooltip>
                    <h2 className="font-bold text-lg">ABC Editor</h2>
                </div>
                
                <div className="flex gap-2">
                    <Tooltip content="Load a demo ABC snippet" position="bottom" className="w-auto">
                        <button 
                            onClick={() => setContent(EXAMPLE_ABC)} 
                            className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded text-sm font-medium transition"
                        >
                            Load Example
                        </button>
                    </Tooltip>
                    <Tooltip content="Clear editor content" position="bottom" className="w-auto">
                        <button 
                            onClick={() => setContent('')} 
                            className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded text-sm font-medium transition text-red-400 hover:text-red-300"
                        >
                            Clear
                        </button>
                    </Tooltip>
                </div>
            </div>

            {/* Main Editor */}
            <div className="flex-1 relative group">
                <textarea 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full h-full bg-gray-950 border border-gray-800 rounded-xl p-6 font-mono text-green-400 focus:outline-none focus:border-green-600 resize-none shadow-inner text-sm leading-relaxed"
                    spellCheck={false}
                />
                <div className="absolute top-4 right-4 bg-gray-900/80 px-2 py-1 rounded text-xs text-gray-500 pointer-events-none">
                    ABC Notation Format
                </div>
            </div>

            {/* Playback Bar */}
            <div className="bg-gray-900 p-4 rounded-xl border border-gray-800 flex items-center gap-6 shadow-lg sticky bottom-4">
                <Tooltip content={isPlaying ? "Stop Preview" : "Play Preview"} position="top" className="w-auto">
                    <button 
                        onClick={handlePlay}
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition shadow-lg ${isPlaying ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}`}
                    >
                        <span className="material-icons text-white">{isPlaying ? 'stop' : 'play_arrow'}</span>
                    </button>
                </Tooltip>

                <div className="flex-1 flex flex-col gap-1">
                    <div className="flex justify-between text-xs text-gray-400 font-medium">
                        <span>Tempo</span>
                        <span>{bpm} BPM</span>
                    </div>
                    <Tooltip content="Adjust playback speed" position="top">
                        <input 
                            type="range" 
                            min="60" max="240" 
                            value={bpm} 
                            onChange={(e) => setBpm(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-slider"
                        />
                    </Tooltip>
                </div>

                <div className="w-px h-10 bg-gray-800 mx-2"></div>

                <Tooltip content="Export current ABC as Standard MIDI File" position="top" className="w-auto">
                    <button 
                        onClick={() => downloadMidi(content, 'psytrance_sketch.mid')}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition shadow"
                    >
                        <span className="material-icons text-sm">download</span>
                        MIDI
                    </button>
                </Tooltip>
            </div>
        </div>
    );
};

export default EditorView;