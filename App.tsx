import React, { useState, useEffect } from 'react';
import ArrangerView from './components/ArrangerView';
import EditorView from './components/EditorView';
import ChatBot from './components/ChatBot';
import { View, AppState } from './types';
import { generateArrangementData } from './utils/musicTheory';

// Load MidiWriter from CDN dynamically to ensure it is available
const loadScripts = () => {
    const mwScript = document.createElement('script');
    mwScript.src = "https://cdn.jsdelivr.net/npm/midi-writer-js@2.1.4/browser.min.js";
    document.head.appendChild(mwScript);

    const toneScript = document.createElement('script');
    toneScript.src = "https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.49/Tone.js";
    document.head.appendChild(toneScript);
};

const App: React.FC = () => {
    useEffect(() => {
        loadScripts();
    }, []);

    const [view, setView] = useState<View>(View.ARRANGER);
    const [appState, setAppState] = useState<AppState>({
        genre: 'Goa Trance',
        mood: 'Energetic',
        length: 5,
        bpm: 145,
        key: 'Phrygian E',
        scale: 'Phrygian',
        arrangement: [],
        activeSectionIndex: null,
        abcContent: '',
        isPlaying: false
    });

    return (
        <div className="container mx-auto max-w-6xl px-4 py-6 min-h-screen flex flex-col relative">
            {/* Header */}
            <header className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-pink-900/20">
                        <span className="material-icons text-white">graphic_eq</span>
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-white">AI Arranger</h1>
                        <p className="text-xs text-purple-400 font-medium uppercase tracking-wider">Psytrance Edition</p>
                    </div>
                </div>
                
                <nav className="bg-gray-900 p-1 rounded-lg border border-gray-800 flex gap-1">
                    <button 
                        onClick={() => setView(View.ARRANGER)}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition flex items-center gap-2 ${view === View.ARRANGER ? 'bg-gray-700 text-white shadow' : 'text-gray-400 hover:text-gray-200'}`}
                    >
                        <span className="material-icons text-sm">view_timeline</span>
                        Arranger
                    </button>
                    <button 
                        onClick={() => setView(View.EDITOR)}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition flex items-center gap-2 ${view === View.EDITOR ? 'bg-gray-700 text-white shadow' : 'text-gray-400 hover:text-gray-200'}`}
                    >
                         <span className="material-icons text-sm">queue_music</span>
                        ABC Editor
                    </button>
                </nav>
            </header>

            {/* Main Content */}
            <main className="flex-1">
                {view === View.ARRANGER ? (
                    <ArrangerView 
                        appState={appState} 
                        setAppState={setAppState} 
                        switchToEditor={(abc) => {
                            setAppState(prev => ({ ...prev, abcContent: abc || prev.abcContent }));
                            setView(View.EDITOR);
                        }}
                    />
                ) : (
                    <EditorView 
                        initialContent={appState.abcContent} 
                        onBack={() => setView(View.ARRANGER)}
                    />
                )}
            </main>

             {/* Footer */}
             <footer className="text-center text-gray-600 text-xs py-4 border-t border-gray-800 mt-4">
                Built with React, Tailwind & Tone.js • No Server Required
            </footer>
            
            {/* Chat Bot Overlay */}
            <ChatBot />
        </div>
    );
};

export default App;