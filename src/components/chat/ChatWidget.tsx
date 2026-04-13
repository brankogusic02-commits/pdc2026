import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../i18n';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const chatTranslations = {
  hr: {
    title: 'PDC Asistent',
    subtitle: 'Pitajte nas bilo što',
    placeholder: 'Upišite poruku...',
    greeting: 'Pozdrav! 👋 Ja sam PDC virtualni asistent. Kako vam mogu pomoći? Pitajte me o našim uslugama dijamantnog rezanja i bušenja betona.',
    errorMessage: 'Došlo je do greške. Pokušajte ponovo ili nas nazovite.',
    rateLimited: 'Previše poruka. Pričekajte minutu.',
    sessionLimit: 'Dostigli ste limit poruka. Za daljnja pitanja nazovite nas na +385 91 945 1637 ili pišite na info@pdc.hr.',
    callUs: 'Nazovite nas',
  },
  en: {
    title: 'PDC Assistant',
    subtitle: 'Ask us anything',
    placeholder: 'Type a message...',
    greeting: 'Hello! 👋 I\'m the PDC virtual assistant. How can I help you? Ask me about our diamond cutting and concrete drilling services.',
    errorMessage: 'An error occurred. Please try again or call us.',
    rateLimited: 'Too many messages. Please wait a minute.',
    sessionLimit: 'You\'ve reached the message limit. For further questions call +385 91 945 1637 or email info@pdc.hr.',
    callUs: 'Call us',
  },
};

const COOLDOWN_MS = 3000;
const MAX_MESSAGE_LENGTH = 500;
const MAX_SESSION_MESSAGES = 20;

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { language } = useLanguage();
  const t = chatTranslations[language];

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        id: 'greeting',
        role: 'model',
        text: t.greeting,
      }]);
    }
  }, [isOpen, messages.length, t.greeting]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const userMessageCount = messages.filter((m) => m.role === 'user').length;
  const sessionLimitReached = userMessageCount >= MAX_SESSION_MESSAGES;

  const sendMessage = async () => {
    const text = input.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!text || isLoading || cooldown) return;

    if (sessionLimitReached) {
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), role: 'model', text: t.sessionLimit },
      ]);
      setInput('');
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text,
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      // Send only last 10 messages to API to save tokens and limit prompt injection surface
      const apiMessages = updatedMessages
        .filter((m) => m.id !== 'greeting')
        .map((m) => ({ role: m.role, text: m.text }))
        .slice(-10);

      const res = await fetch('/.netlify/functions/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await res.json();

      if (res.status === 429) {
        setMessages((prev) => [
          ...prev,
          { id: (Date.now() + 1).toString(), role: 'model', text: t.rateLimited },
        ]);
        return;
      }

      if (!res.ok) throw new Error('API error');

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'model', text: data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'model', text: t.errorMessage },
      ]);
    } finally {
      setIsLoading(false);
      setCooldown(true);
      setTimeout(() => setCooldown(false), COOLDOWN_MS);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-24 right-4 z-50 w-14 h-14 bg-[#E9B308] text-slate-900 rounded-full shadow-lg hover:shadow-xl hover:bg-yellow-400 transition-shadow flex items-center justify-center"
            aria-label="Open chat"
          >
            <MessageCircle className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed bottom-24 right-4 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[calc(100vh-8rem)] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 text-white rounded-t-2xl shrink-0">
              <div>
                <h3 className="font-semibold text-sm">{t.title}</h3>
                <p className="text-xs text-slate-400">{t.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="tel:+385919451637"
                  className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors"
                  aria-label={t.callUs}
                  title={t.callUs}
                >
                  <Phone className="w-4 h-4 text-[#E9B308]" />
                </a>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-slate-700 rounded-lg transition-colors"
                  aria-label="Close chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#E9B308] text-slate-900 rounded-br-md'
                        : 'bg-slate-100 text-slate-800 rounded-bl-md'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="px-3 py-3 border-t border-slate-200 shrink-0">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t.placeholder}
                  maxLength={MAX_MESSAGE_LENGTH}
                  disabled={isLoading || sessionLimitReached}
                  className="flex-1 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E9B308]/50 focus:border-[#E9B308] disabled:opacity-50 placeholder:text-slate-400"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || isLoading || cooldown}
                  className="p-2 bg-[#E9B308] text-slate-900 rounded-xl hover:bg-yellow-400 transition-colors disabled:opacity-40 disabled:hover:bg-[#E9B308]"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
