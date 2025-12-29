
import React, { useState } from 'react';
import { MessageSquare, X, Send, Loader2 } from 'lucide-react';
import { askArtConsultant } from '../services/gemini';

const AIConsultant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: '안녕하세요. 홍혜경 작가의 작품 세계와 아트테크 가이드에 대해 궁금하신 점이 있으신가요? 제가 도움을 드릴 수 있습니다.' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const aiResponse = await askArtConsultant(userMsg);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse || '죄송합니다. 오류가 발생했습니다.' }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isOpen ? (
        <div className="bg-white w-80 sm:w-96 h-[500px] shadow-2xl rounded-2xl flex flex-col border border-gray-100 animate-fade-in-up">
          <div className="p-4 border-b flex justify-between items-center bg-secondary text-white rounded-t-2xl">
            <span className="text-sm font-serif tracking-widest">ART CONSULTANT</span>
            <button onClick={() => setIsOpen(false)}><X size={18} /></button>
          </div>
          
          <div className="flex-grow p-4 overflow-y-auto space-y-4 text-sm leading-relaxed">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-xl ${m.role === 'user' ? 'bg-accent text-white' : 'bg-gray-100 text-secondary'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-xl">
                  <Loader2 className="animate-spin" size={16} />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t flex space-x-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="작품 소장 가치가 궁금해요..."
              className="flex-grow text-xs border rounded-full px-4 py-2 outline-none focus:border-accent"
            />
            <button 
              onClick={handleSend}
              className="bg-accent text-white p-2 rounded-full hover:opacity-90 transition-opacity"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-secondary text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform flex items-center space-x-2"
        >
          <MessageSquare size={24} />
          <span className="hidden sm:inline text-xs font-serif tracking-widest pr-2">ART-TECH CONSULTANT</span>
        </button>
      )}
    </div>
  );
};

export default AIConsultant;
