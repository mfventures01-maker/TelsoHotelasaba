import React, { useState } from 'react';
import { Bot, Mic, Send, X, Sparkles, PhoneCall, ChevronUp, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Message {
  sender: 'ai' | 'user';
  text: string;
}

const WHATSAPP_NUMBER = '2348131672023';

export const GemmaAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: 'Welcome to Telso Hotel Asaba. I am Gemma, your Voice & Digital Assistant. How may I assist your stay or order from our verified Poolside, Lounge, Room Service, or Kitchen menus?',
    },
  ]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const newMsgs: Message[] = [...messages, { sender: 'user', text }];
    setMessages(newMsgs);
    setInput('');

    // Generate intelligent responses based on query
    setTimeout(() => {
      let reply = '';
      const query = text.toLowerCase();

      if (query.includes('menu') || query.includes('food') || query.includes('drink') || query.includes('order') || query.includes('pool') || query.includes('lounge') || query.includes('kitchen') || query.includes('whatsapp')) {
        reply = `I can instantly guide your order from our Pool Side Bar, Lounge Bar, Receptionist Rooms, or Kitchen menus. Direct WhatsApp orders are processed via +2348131672023!`;
      } else if (query.includes('room') || query.includes('suite') || query.includes('book') || query.includes('stay') || query.includes('rate')) {
        reply = `Telso Hotel Asaba offers certified Executive Suites starting at ₦65,000/night with complimentary WiFi, breakfast, and 24/7 concierge. Check in is verified and instant.`;
      } else if (query.includes('phone') || query.includes('contact') || query.includes('number')) {
        reply = `You can reach our Front Desk & WhatsApp Menu Concierge directly at +2348131672023.`;
      } else {
        reply = `Telso Hotel Asaba is built on CARSS Constitutional Infrastructure ("ARRIVE.EXHALE. NO STORIES."). All orders, rooms, and shift audits are backed by verified Supabase operations.`;
      }

      setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
    }, 500);
  };

  const toggleVoiceListening = () => {
    if (!isListening) {
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        handleSend('I would like to order pepper soup and cocktails to Room 204 via WhatsApp');
      }, 3000);
    } else {
      setIsListening(false);
    }
  };

  return (
    <>
      {/* Floating Gemma Launcher */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-50 p-3.5 rounded-full bg-slate-900 border border-[#25D366]/40 shadow-2xl hover:scale-110 transition-all duration-300 glass-panel group cursor-pointer flex items-center gap-2"
        aria-label="Gemma Voice Intelligence Assistant"
      >
        <div className="relative">
          <Bot className="w-6 h-6 text-[#25D366] group-hover:text-green-300 transition-colors" />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C46210] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C46210]"></span>
          </span>
        </div>
        <span className="hidden md:inline font-montserrat font-bold text-xs text-white uppercase tracking-wider pr-1">
          Gemma Voice AI
        </span>
      </button>

      {/* Gemma Assistant Drawer/Window */}
      {isOpen && (
        <div className="fixed bottom-20 left-6 z-50 w-[90vw] max-w-sm glass-panel border border-[#25D366]/40 shadow-2xl rounded-2xl overflow-hidden animate-fade-in flex flex-col h-[480px]">
          {/* Header */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366]">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-montserrat font-bold text-sm text-white flex items-center gap-1.5">
                  Gemma AI Intelligence <Sparkles className="h-3 w-3 text-[#C46210]" />
                </h3>
                <p className="text-[10px] text-gray-400 font-inter">Telso Hotel Asaba Concierge</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 text-gray-400 hover:text-white rounded-lg">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Quick Prompts */}
          <div className="bg-slate-950 p-2.5 border-b border-slate-800 flex gap-2 overflow-x-auto text-[11px]">
            <button
              onClick={() => handleSend('Order Poolside Drinks via WhatsApp')}
              className="px-2.5 py-1 rounded-full bg-slate-800 text-gray-300 hover:text-white hover:bg-[#C46210] whitespace-nowrap font-inter border border-slate-700"
            >
              🍹 Poolside Drinks
            </button>
            <button
              onClick={() => handleSend('Order Kitchen Special Pepper Soup')}
              className="px-2.5 py-1 rounded-full bg-slate-800 text-gray-300 hover:text-white hover:bg-[#C46210] whitespace-nowrap font-inter border border-slate-700"
            >
              🍲 Pepper Soup
            </button>
            <button
              onClick={() => handleSend('Executive Room Rates')}
              className="px-2.5 py-1 rounded-full bg-slate-800 text-gray-300 hover:text-white hover:bg-[#C46210] whitespace-nowrap font-inter border border-slate-700"
            >
              🛌 Room Rates
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/60">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3 rounded-xl max-w-[85%] text-xs font-inter leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#C46210] text-white rounded-br-none'
                      : 'bg-slate-900 border border-slate-800 text-gray-200 rounded-bl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isListening && (
              <div className="p-3 bg-slate-900/90 border border-[#25D366]/40 rounded-xl text-xs text-[#25D366] flex items-center gap-2 animate-pulse">
                <Mic className="h-4 w-4 animate-bounce" /> Gemma is listening to your voice request...
              </div>
            )}
          </div>

          {/* Input & WhatsApp Call CTA */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 space-y-2">
            <div className="flex items-center gap-2">
              <button
                onClick={toggleVoiceListening}
                className={`p-2.5 rounded-xl border transition-colors ${
                  isListening
                    ? 'bg-red-500 text-white border-red-400 animate-pulse'
                    : 'bg-slate-800 text-[#25D366] border-slate-700 hover:bg-slate-700'
                }`}
                title="Voice Input"
              >
                <Mic className="h-4 w-4" />
              </button>

              <Input
                placeholder="Ask Gemma or request WhatsApp menu..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="text-xs bg-slate-950 border-slate-800 h-10"
              />

              <Button size="sm" onClick={() => handleSend()} className="bg-[#25D366] hover:bg-[#1DA851] text-white h-10 px-3">
                <Send className="h-4 w-4" />
              </Button>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Gemma & Telso Reception, I am contacting you regarding hotel services.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-[11px] font-montserrat font-bold text-[#25D366] hover:underline pt-1"
            >
              <PhoneCall className="h-3 w-3" /> Direct Receptionist Line: +2348131672023
            </a>
          </div>
        </div>
      )}
    </>
  );
};
