import React, { useState, useRef } from 'react';
import { GENRES, MOODS, PRODUCTION_TIPS, SECTIONS_CONFIG } from '../constants';
import { generateArrangementData, formatTime, calculateTotalDuration } from '../utils/musicTheory';
import { Section, AppState } from '../types';
import { getMidiDataUri } from '../services/midiService';
import { generateAbc } from '../services/abcService';
import Tooltip from './Tooltip';

interface Props {
    appState: AppState;
    setAppState: React.Dispatch<React.SetStateAction<AppState>>;
    switchToEditor: (abc: string) => void;
}

const ArrangerView: React.FC<Props> = ({ appState, setAppState, switchToEditor }) => {
    const [copyTip, setCopyTip] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const handleGenerate = () => {
        const { arrangement, bpm, key } = generateArrangementData(appState.genre, appState.mood, appState.length);
        const abc = generateAbc(arrangement, bpm, key);
        
        setAppState(prev => ({
            ...prev,
            arrangement,
            bpm,
            key,
            abcContent: abc,
            activeSectionIndex: 0
        }));
    };

    const handleSectionClick = (index: number) => {
        setAppState(prev => ({ ...prev, activeSectionIndex: index }));
    };

    const handleDragStart = (e: React.DragEvent, section: Section) => {
        const uri = getMidiDataUri(section.name, appState.bpm);
        e.dataTransfer.setData("DownloadURL", `audio/midi:${section.name}.mid:${uri}`);
    };

    const activeSection = appState.arrangement[appState.activeSectionIndex || 0];
    const totalDuration = calculateTotalDuration(appState.arrangement, appState.bpm);

    const copyToClipboard = () => {
        const text = appState.arrangement.map(s => `${s.name} (${s.bars} bars) - ${s.key}`).join('\n');
        navigator.clipboard.writeText(`Track: ${appState.key} @ ${appState.bpm}BPM\n\n${text}`);
        setCopyTip(true);
        setTimeout(() => setCopyTip(false), 2000);
    };

    return (
        <div className="flex flex-col h-full gap-6 pb-20">
            {/* Controls */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800">
                <Tooltip content={GENRES[appState.genre]?.description || "Select a musical style"}>
                    <div className="flex flex-col space-y-2">
                        <label className="text-sm font-medium text-gray-400">Genre</label>
                        <select 
                            className="bg-gray-800 border border-gray-700 text-white rounded-lg p-2 focus:ring-2 focus:ring-pink-600 outline-none"
                            value={appState.genre}
                            onChange={(e) => setAppState(prev => ({...prev, genre: e.target.value}))}
                        >
                            {Object.keys(GENRES).map(g => <option key={g} value={g}>{g}</option>)}
                        </select>
                    </div>
                </Tooltip>
                
                <Tooltip content="Mood influences BPM, scale choice, and energy flow">
                    <div className="flex flex-col space-y-2">
                        <label className="text-sm font-medium text-gray-400">Stimmung</label>
                        <select 
                            className="bg-gray-800 border border-gray-700 text-white rounded-lg p-2 focus:ring-2 focus:ring-pink-600 outline-none"
                            value={appState.mood}
                            onChange={(e) => setAppState(prev => ({...prev, mood: e.target.value}))}
                        >
                            {MOODS.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                    </div>
                </Tooltip>

                <Tooltip content={`Structure complexity: ${appState.length < 5 ? 'Short' : appState.length > 8 ? 'Extended' : 'Standard'}`}>
                    <div className="flex flex-col space-y-2">
                        <label className="text-sm font-medium text-gray-400 flex justify-between">
                            <span>Länge</span>
                            <span className="text-pink-500">{appState.length}</span>
                        </label>
                        <input 
                            type="range" 
                            min="2" max="12" 
                            value={appState.length}
                            onChange={(e) => setAppState(prev => ({...prev, length: parseInt(e.target.value)}))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-slider"
                        />
                    </div>
                </Tooltip>

                <div className="flex items-end">
                    <Tooltip content="Generate a unique arrangement based on current settings">
                        <button 
                            onClick={handleGenerate}
                            className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold py-2 px-4 rounded-lg shadow-lg transform transition hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                        >
                            <span className="material-icons">auto_fix_high</span>
                            Generieren
                        </button>
                    </Tooltip>
                </div>
            </div>

            {/* Timeline */}
            {appState.arrangement.length > 0 ? (
                <div className="flex flex-col gap-2">
                     <div className="flex justify-between items-end px-2">
                        <h2 className="text-xl font-bold text-white">Arrangement Timeline</h2>
                        <span className="text-gray-400 text-sm">Drag sections to export MIDI</span>
                    </div>
                    <div 
                        className="flex overflow-x-auto gap-1 pb-4 pt-2 px-1 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
                        ref={scrollContainerRef}
                    >
                        {appState.arrangement.map((section, idx) => (
                            <Tooltip key={section.id} content="Click for details • Drag for MIDI" className="flex-shrink-0 w-auto">
                                <div 
                                    draggable
                                    onDragStart={(e) => handleDragStart(e, section)}
                                    onClick={() => handleSectionClick(idx)}
                                    className={`
                                        rounded-lg p-3 cursor-pointer transition-all duration-200 border-2
                                        flex flex-col justify-between min-w-[140px] relative overflow-hidden group
                                        bg-gradient-to-br ${section.color}
                                        ${appState.activeSectionIndex === idx ? 'border-white scale-105 z-10 shadow-xl' : 'border-transparent opacity-80 hover:opacity-100'}
                                    `}
                                    style={{ width: `${Math.max(140, section.bars * 8)}px` }}
                                >
                                    <div className="flex justify-between items-start relative z-10">
                                        <span className="font-bold text-shadow-sm">{section.name}</span>
                                        <span className="text-xs bg-black/30 px-1.5 py-0.5 rounded">{section.bars} Bars</span>
                                    </div>
                                    
                                    <div className="mt-4 space-y-1 relative z-10">
                                        <div className="h-1 w-full bg-black/20 rounded-full overflow-hidden">
                                            <div className="h-full bg-white/80" style={{width: `${section.energy * 10}%`}}></div>
                                        </div>
                                        <div className="flex gap-1 text-[10px] text-white/80 truncate">
                                            {section.instruments.slice(0,2).join(', ')}
                                        </div>
                                    </div>

                                    {/* Hover Overlay Icon */}
                                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                                        <span className="material-icons text-white/50">drag_indicator</span>
                                    </div>
                                </div>
                            </Tooltip>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex items-center justify-center h-40 border-2 border-dashed border-gray-800 rounded-xl text-gray-600">
                    Klicke "Generieren" um zu starten
                </div>
            )}

            {/* Bottom Panel */}
            {appState.arrangement.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
                    {/* Summary */}
                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 shadow-lg">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <span className="material-icons text-pink-500">analytics</span> 
                            Übersicht
                        </h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-800 p-3 rounded-lg">
                                    <div className="text-xs text-gray-400">Dauer</div>
                                    <div className="text-xl font-mono text-pink-400">{formatTime(totalDuration)}</div>
                                </div>
                                <div className="bg-gray-800 p-3 rounded-lg">
                                    <div className="text-xs text-gray-400">BPM</div>
                                    <div className="text-xl font-mono text-blue-400">{appState.bpm}</div>
                                </div>
                                <div className="bg-gray-800 p-3 rounded-lg col-span-2">
                                    <div className="text-xs text-gray-400">Key</div>
                                    <div className="text-xl font-mono text-green-400">{appState.key}</div>
                                </div>
                            </div>
                            
                            <div className="pt-4 space-y-2">
                                <Tooltip content="View and edit the ABC notation code">
                                    <button 
                                        onClick={() => switchToEditor(appState.abcContent)}
                                        className="w-full py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2"
                                    >
                                        <span className="material-icons text-sm">edit_note</span>
                                        Open in Editor
                                    </button>
                                </Tooltip>
                                <Tooltip content="Copy track structure to clipboard">
                                    <button 
                                        onClick={copyToClipboard}
                                        className="w-full py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition flex items-center justify-center gap-2 relative"
                                    >
                                        <span className="material-icons text-sm">content_copy</span>
                                        {copyTip ? "Kopiert!" : "Export Text Summary"}
                                    </button>
                                </Tooltip>
                            </div>
                        </div>
                    </div>

                    {/* Details Panel */}
                    {activeSection && (
                        <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 shadow-lg lg:col-span-2 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                                        {activeSection.name}
                                    </h3>
                                    <p className="text-gray-400 text-sm">{SECTIONS_CONFIG[activeSection.name.includes('Intro') ? 'Intro' : 'Default']?.description || "Section Detail"}</p>
                                </div>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 bg-pink-900/50 text-pink-300 text-xs rounded border border-pink-800">
                                        Energy: {activeSection.energy}/10
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
                                <div>
                                    <h4 className="text-sm font-bold text-gray-500 uppercase mb-2">Instrumente</h4>
                                    <ul className="space-y-1">
                                        {activeSection.instruments.map(inst => (
                                            <li key={inst} className="flex items-center gap-2 text-sm text-gray-300">
                                                <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>
                                                {inst}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-gray-500 uppercase mb-2">Akkordfolge (Suggested)</h4>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {activeSection.chords.map((chord, i) => (
                                            <span key={i} className="px-3 py-1 bg-gray-800 border border-gray-700 rounded text-gray-200 font-mono text-sm">
                                                {chord}
                                            </span>
                                        ))}
                                    </div>
                                    
                                    <div className="bg-blue-900/20 border-l-4 border-blue-500 p-3 rounded-r">
                                        <h5 className="text-blue-400 text-xs font-bold uppercase mb-1">Production Tip</h5>
                                        <p className="text-sm text-gray-300 italic">"{activeSection.tip}"</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ArrangerView;