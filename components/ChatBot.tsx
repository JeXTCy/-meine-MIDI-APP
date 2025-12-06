import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";

const ChatBot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [chatSession, setChatSession] = useState<any>(null);

    useEffect(() => {
        if (isOpen && !chatSession) {
            try {
                // Using process.env.API_KEY as instructed
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                const chat = ai.chats.create({
                    model: 'gemini-3-pro-preview',
                    config: {
                        systemInstruction: "You are a helpful AI assistant for a Psytrance Music Arranger app. You help users with music theory, production tips for Psytrance genres (Goa, Full-on, Dark, etc.), and explaining how this app works. Be concise, friendly, and knowledgeable about electronic music production.",
                    },
                });
                setChatSession(chat);
            } catch (error) {
                console.error("Failed to initialize Gemini chat:", error);
                setMessages(prev => [...prev, { role: 'model', text: "Error: Could not connect to AI service. Please check your API Key." }]);
            }
        }
    }, [isOpen, chatSession]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim() || !chatSession) return;

        const userMessage = input;
        setInput('');
        setMessages((prev) => [...prev, { role: 'user', text: userMessage }]);
        setIsLoading(true);

        try {
            const result = await chatSession.sendMessage({ message: userMessage });
            setMessages((prev) => [...prev, { role: 'model', text: result.text }]);
        } catch (error) {
            console.error('Chat error:', error);
            setMessages((prev) => [...prev, { role: 'model', text: "Sorry, something went wrong. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
             {/* Chat Window */}
            <div className={`pointer-events-auto transition-all duration-300 ease-in-out transform origin-bottom-right ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-10 pointer-events-none absolute bottom-16 right-0'}`}>
                 <div className="mb-4 w-[340px] h-[500px] bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden ring-1 ring-white/10">
                    <div className="bg-gray-800/50 backdrop-blur-md p-4 border-b border-gray-700 flex justify-between items-center">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            Gemini Assistant
                        </h3>
                        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition">
                            <span className="material-icons text-lg">close</span>
                        </button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-950/50">
                        {messages.length === 0 && (
                            <div className="text-center text-gray-500 text-sm mt-10 px-6">
                                <span className="material-icons text-4xl mb-2 text-gray-700">psychology</span>
                                <p>Ask me about Psytrance production, scales, or how to use the arranger!</p>
                            </div>
                        )}
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                                    msg.role === 'user' 
                                    ? 'bg-pink-600 text-white rounded-br-sm' 
                                    : 'bg-gray-800 text-gray-200 rounded-bl-sm border border-gray-700'
                                }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                 <div className="bg-gray-800 rounded-2xl px-4 py-3 rounded-bl-sm border border-gray-700 flex gap-1.5">
                                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></div>
                                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-75"></div>
                                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-150"></div>
                                 </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
    
                    <div className="p-3 bg-gray-800/50 backdrop-blur-sm border-t border-gray-700 flex gap-2">
                        <input 
                            type="text" 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask Gemini..."
                            className="flex-1 bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all"
                        />
                        <button 
                            onClick={handleSend}
                            disabled={isLoading || !input.trim()}
                            className="bg-pink-600 hover:bg-pink-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl w-10 h-10 flex items-center justify-center transition shadow-lg shadow-pink-900/20"
                        >
                            <span className="material-icons text-sm">send</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Toggle Button */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`pointer-events-auto w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transform transition-all duration-300 hover:scale-110 active:scale-95 ${isOpen ? 'bg-gray-700 text-gray-300 rotate-90' : 'bg-gradient-to-r from-pink-600 to-purple-600 text-white'}`}
            >
                <span className="material-icons text-2xl">{isOpen ? 'close' : 'smart_toy'}</span>
            </button>
        </div>
    );
};

export default ChatBot;