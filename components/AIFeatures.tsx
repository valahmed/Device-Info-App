import React, { useState, useRef, useEffect } from 'react';
import { generateTechResponse, generateTechImage } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIFeatures: React.FC = () => {
  const [mode, setMode] = useState<'chat' | 'image'>('chat');
  
  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hello! I am TechLab AI. Ask me about device specs, troubleshooting, or tech concepts!', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Image Gen State
  const [imgPrompt, setImgPrompt] = useState('');
  const [generatedImg, setGeneratedImg] = useState<string | null>(null);
  const [imgLoading, setImgLoading] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendChat = async () => {
    if (!input.trim()) return;
    
    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await generateTechResponse(userMsg.text);
      setMessages(prev => [...prev, { role: 'model', text: response, timestamp: Date.now() }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered a network error.", timestamp: Date.now(), isError: true }]);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!imgPrompt.trim()) return;
    setImgLoading(true);
    setGeneratedImg(null);
    try {
       const b64 = await generateTechImage(imgPrompt + " futuristic tech style, high quality, 4k, detailed");
       setGeneratedImg(b64);
    } catch (err) {
       alert("Failed to generate image. Please try again.");
    } finally {
      setImgLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col pb-20 animate-fade-in">
      {/* Toggle Header */}
      <div className="p-4 flex gap-2">
        <button 
          onClick={() => setMode('chat')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all shadow-sm ${mode === 'chat' ? 'bg-primary text-white' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}
        >
          <i className="fas fa-bolt mr-2"></i> Fast Chat
        </button>
        <button 
          onClick={() => setMode('image')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all shadow-sm ${mode === 'image' ? 'bg-secondary text-white' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}
        >
          <i className="fas fa-image mr-2"></i> Gen Image
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden relative">
        
        {/* CHAT MODE */}
        {mode === 'chat' && (
          <div className="h-full flex flex-col">
             <div className="flex-1 overflow-y-auto p-4 space-y-4">
               {messages.map((msg, idx) => (
                 <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-primary text-white rounded-br-none' 
                        : 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-100 dark:border-transparent'
                    } ${msg.isError ? 'bg-red-500/20 border border-red-500' : ''}`}>
                      {msg.text}
                    </div>
                 </div>
               ))}
               {loading && (
                 <div className="flex justify-start">
                   <div className="bg-white dark:bg-slate-700 p-3 rounded-2xl rounded-bl-none flex gap-1 shadow-sm border border-slate-100 dark:border-transparent">
                     <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                     <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                     <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></div>
                   </div>
                 </div>
               )}
               <div ref={messagesEndRef} />
             </div>
             <div className="p-4 bg-white/80 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex gap-2 backdrop-blur-sm">
               <input 
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                 placeholder="Ask TechLab..."
                 className="flex-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-primary text-slate-800 dark:text-white"
               />
               <button 
                 onClick={handleSendChat}
                 disabled={loading}
                 className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-blue-600 disabled:opacity-50 shadow-md"
               >
                 <i className="fas fa-paper-plane text-white"></i>
               </button>
             </div>
          </div>
        )}

        {/* IMAGE GEN MODE */}
        {mode === 'image' && (
          <div className="h-full p-4 overflow-y-auto">
             <div className="glass-panel p-6 rounded-2xl text-center mb-6">
                <div className="w-16 h-16 bg-secondary/20 text-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                  <i className="fas fa-wand-magic-sparkles"></i>
                </div>
                <h3 className="text-xl font-bold mb-2 text-slate-800 dark:text-white">Tech Wallpaper Gen</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">Generate futuristic, tech-inspired wallpapers using Imagen 4.</p>
                
                <div className="relative mb-4">
                  <textarea 
                    value={imgPrompt}
                    onChange={(e) => setImgPrompt(e.target.value)}
                    placeholder="Describe a futuristic device, neon circuit, or cyberpunk city..."
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm h-24 focus:outline-none focus:border-secondary resize-none text-slate-800 dark:text-white"
                  />
                </div>
                <button 
                  onClick={handleGenerateImage}
                  disabled={imgLoading || !imgPrompt}
                  className="w-full bg-secondary hover:bg-violet-600 py-3 rounded-xl font-medium disabled:opacity-50 transition-colors flex items-center justify-center gap-2 text-white shadow-lg"
                >
                  {imgLoading ? (
                    <><i className="fas fa-spinner fa-spin"></i> Generating...</>
                  ) : (
                    <><i className="fas fa-paint-brush"></i> Generate</>
                  )}
                </button>
             </div>

             {generatedImg && (
               <div className="glass-panel p-4 rounded-2xl animate-fade-in">
                 <img src={generatedImg} alt="Generated Tech" className="w-full rounded-lg shadow-lg mb-4" />
                 <a 
                   href={generatedImg} 
                   download="techlab-gen.jpg"
                   className="block w-full bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 py-2 text-center rounded-lg text-sm text-slate-800 dark:text-white transition-colors"
                 >
                   Download Image
                 </a>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIFeatures;