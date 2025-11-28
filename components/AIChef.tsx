import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Wine } from 'lucide-react';
import { Translation, Language } from '../types';
import { getAntonioResponse } from '../services/geminiService';

interface AIChefProps {
  t: Translation['ai'];
  lang: Language;
}

const AIChef: React.FC<AIChefProps> = ({ t, lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: lang === 'it' ? "Ciao! Sono Antonio. Posso consigliarti un vino o un piatto?" : "Ciao! I am Antonio. Can I recommend a wine or a dish?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Reset greeting on lang change if only one message
  useEffect(() => {
    if (messages.length === 1) {
       setMessages([{ role: 'bot', text: lang === 'it' ? "Ciao! Sono Antonio. Posso consigliarti un vino o un piatto?" : "Ciao! I am Antonio. Can I recommend a wine or a dish?" }]);
    }
  }, [lang]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const response = await getAntonioResponse(userMsg, lang);
    
    setMessages(prev => [...prev, { role: 'bot', text: response }]);
    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 bg-wine-red text-white p-4 rounded-full shadow-2xl hover:bg-terra-dark transition-all duration-300 transform hover:scale-110 flex items-center gap-2 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <Wine size={24} />
        <span className="font-serif hidden md:inline">Ask Antonio</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[350px] md:w-[400px] h-[500px] bg-cream border border-stone-300 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in-up font-sans">
          
          {/* Header */}
          <div className="bg-wine-red text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-cream/20 flex items-center justify-center">
                <span className="text-lg">👨‍🍳</span>
              </div>
              <div>
                <h3 className="font-serif font-bold">{t.title}</h3>
                <span className="text-xs text-white/70 block flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse"></span>
                  Online
                </span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[80%] p-3 rounded-lg text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-terra-cotta text-white rounded-tr-none' 
                      : 'bg-white text-stone-800 border border-stone-200 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                 <div className="bg-white p-3 rounded-lg rounded-tl-none border border-stone-200 shadow-sm flex gap-1">
                    <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce delay-100"></span>
                    <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce delay-200"></span>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-stone-200">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t.placeholder}
                className="flex-1 bg-stone-100 border border-stone-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-terra-cotta"
              />
              <button 
                onClick={handleSend}
                disabled={loading}
                className="bg-terra-cotta text-white p-2 rounded-full hover:bg-terra-dark transition-colors disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
            <div className="text-[10px] text-center text-stone-400 mt-2">
              {t.disclaimer}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChef;
