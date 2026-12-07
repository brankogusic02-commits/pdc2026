import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../i18n';
import { SITE } from '../../site';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  /** Error replies get call / WhatsApp buttons under them. */
  error?: boolean;
}

/** Event other components dispatch to open the chat (mobile bottom bar). */
export const OPEN_CHAT_EVENT = 'pdc:open-chat';

/** Renders phone numbers and e-mail addresses in a reply as links. */
function Linkified({ text }: { text: string }) {
  const parts = text.split(/(\+385[\d ]{8,14}\d|\b0\d{2}[\d ]{6,9}\d|[\w.+-]+@[\w-]+\.[\w.]+\w)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return part;
        const href = part.includes('@') ? `mailto:${part}` : `tel:${part.replace(/ /g, '')}`;
        return (
          <a key={i} href={href} className="font-semibold underline underline-offset-2">
            {part}
          </a>
        );
      })}
    </>
  );
}

const t = {
  title: 'PDC Asistent',
  subtitle: 'Pitajte nas o uslugama',
  placeholder: 'Upišite poruku...',
    greeting: 'Pozdrav! 👋 Ja sam PDC virtualni asistent. Kako vam mogu pomoći? Pitajte me o našim uslugama dijamantnog rezanja, bušenja te brušenja i poliranja betona.',
  errorMessage: 'Asistent trenutno ne odgovara. Pokušajte ponovno ili nam se javite izravno:',
  rateLimited: 'Previše poruka. Pričekajte minutu.',
  sessionLimit: 'Dostigli ste limit poruka. Za daljnja pitanja nazovite nas na +385 91 945 1637 ili pišite na info@pdc.hr.',
  callUs: 'Nazovite nas',
  openChat: 'Otvorite chat',
  closeChat: 'Zatvorite chat',
  sendMessage: 'Pošaljite poruku',
  bubble: 'Imate pitanje? Pitajte nas!',
};

const tEn = {
  ...t,
  title: 'PDC Assistant',
  subtitle: 'Ask us about our services',
  placeholder: 'Type a message...',
    greeting: 'Hello! 👋 I\'m the PDC virtual assistant. How can I help you? Ask me about our diamond cutting, drilling and concrete grinding & polishing services.',
  errorMessage: 'The assistant is not responding right now. Please try again or contact us directly:',
  rateLimited: 'Too many messages. Please wait a minute.',
  sessionLimit: 'You\'ve reached the message limit. For further questions call +385 91 945 1637 or email info@pdc.hr.',
  callUs: 'Call us',
  openChat: 'Open chat',
  closeChat: 'Close chat',
  sendMessage: 'Send message',
  bubble: 'Have a question? Ask us!',
};

const tDe = {
  ...t,
  title: 'PDC Assistent',
  subtitle: 'Fragen Sie uns zu unseren Leistungen',
  placeholder: 'Nachricht eingeben...',
    greeting: 'Hallo! 👋 Ich bin der virtuelle PDC-Assistent. Wie kann ich Ihnen helfen? Fragen Sie mich zu unseren Diamantschneid-, Bohr- sowie Betonschleif- und Polierdienstleistungen.',
  errorMessage: 'Der Assistent antwortet gerade nicht. Versuchen Sie es erneut oder kontaktieren Sie uns direkt:',
  rateLimited: 'Zu viele Nachrichten. Bitte warten Sie eine Minute.',
  sessionLimit: 'Sie haben das Nachrichtenlimit erreicht. Für weitere Fragen rufen Sie +385 91 945 1637 an oder schreiben Sie an info@pdc.hr.',
  callUs: 'Anrufen',
  openChat: 'Chat öffnen',
  closeChat: 'Chat schließen',
  sendMessage: 'Nachricht senden',
  bubble: 'Haben Sie eine Frage? Fragen Sie uns!',
};

const COOLDOWN_MS = 4000;
const MAX_MESSAGE_LENGTH = 500;
const MAX_SESSION_MESSAGES = 15;

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  // The "ask us" label only shows on very wide screens (where it covers nothing) and goes away on the first scroll.
  const [bubbleHidden, setBubbleHidden] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 40) {
        setBubbleHidden(true);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { language } = useLanguage();
  const ct = language === 'de' ? tDe : language === 'en' ? tEn : t;

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        id: 'greeting',
        role: 'model',
        text: ct.greeting,
      }]);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener(OPEN_CHAT_EVENT, open);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, open);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // Lock body scroll on mobile when chat is open
  useEffect(() => {
    if (isOpen) {
      const isMobile = window.innerWidth < 640;
      if (isMobile) {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
      }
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
        { id: Date.now().toString(), role: 'model', text: ct.sessionLimit },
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
      const apiMessages = updatedMessages
        .filter((m) => m.id !== 'greeting')
        .map((m) => ({ role: m.role, text: m.text }))
        .slice(-10);

      const res = await fetch('/.netlify/functions/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await res.json().catch(() => null);

      if (res.status === 429) {
        setMessages((prev) => [
          ...prev,
          { id: (Date.now() + 1).toString(), role: 'model', text: ct.rateLimited },
        ]);
        return;
      }

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          { id: (Date.now() + 1).toString(), role: 'model', text: ct.errorMessage, error: true },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'model', text: data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: 'model', text: ct.errorMessage, error: true },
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
      {/* Floating button + label */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="fixed bottom-6 right-4 z-50 hidden cursor-pointer items-center gap-2 md:flex"
            onClick={() => setIsOpen(true)}
          >
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.3 }}
              className={`whitespace-nowrap rounded-tag border-2 border-ink bg-white px-3 py-2 text-base font-semibold text-ink ${bubbleHidden ? 'hidden' : 'hidden min-[1700px]:block'}`}
            >
              {ct.bubble}
            </motion.span>
            <button
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-white text-ink transition-colors hover:bg-plava-wash"
              aria-label={ct.openChat}
            >
              <MessageCircle className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat panel — full screen on mobile, floating on desktop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed z-50 bg-white flex flex-col overflow-hidden
              inset-0 sm:inset-auto
              sm:bottom-24 sm:right-4
              sm:w-[360px] sm:max-w-[calc(100vw-2rem)]
              sm:h-[500px] sm:max-h-[calc(100vh-8rem)]
              sm:shadow-2xl sm:border sm:border-ink"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 sm:py-3 bg-ink text-paper-light shrink-0 safe-area-top">
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-wide">{ct.title}</h3>
                <p className="text-xs text-slate-400">{ct.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="tel:+385919451637"
                  className="p-2 sm:p-1.5 hover:bg-slate-700 active:bg-slate-600 rounded-lg transition-colors"
                  aria-label={ct.callUs}
                  title={ct.callUs}
                >
                  <Phone className="w-5 h-5 sm:w-4 sm:h-4 text-[#F6C11F]" />
                </a>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 sm:p-1.5 hover:bg-slate-700 active:bg-slate-600 rounded-lg transition-colors"
                  aria-label={ct.closeChat}
                >
                  <X className="w-5 h-5 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 overscroll-contain flex flex-col">
              <div className="mt-auto" />
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex mb-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[80%] px-3 py-2.5 sm:py-2 text-sm leading-relaxed ${
                      msg.role === 'user' ? 'bg-signal text-ink' : 'bg-paper text-ink'
                    }`}
                  >
                    <Linkified text={msg.text} />
                    {msg.error && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-1.5 bg-ink px-3 py-1.5 text-xs font-semibold text-paper-light">
                          <Phone className="h-3.5 w-3.5" /> {SITE.phoneDisplay}
                        </a>
                        <a href={SITE.whatsapp} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-ink">
                          WhatsApp
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start mb-3">
                  <div className="bg-paper px-4 py-3">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input — larger touch targets on mobile */}
            <div className="px-3 py-3 border-t border-ink/20 shrink-0 safe-area-bottom">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={ct.placeholder}
                  maxLength={MAX_MESSAGE_LENGTH}
                  disabled={isLoading || sessionLimitReached}
                  className="flex-1 px-3 py-3 sm:py-2 text-base sm:text-sm bg-paper-light border border-ink/30 focus:outline-none focus:ring-2 focus:ring-signal focus:border-ink disabled:opacity-50 placeholder:text-slate-400"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || isLoading || cooldown}
                  className="p-3 sm:p-2 bg-signal text-ink active:scale-95 transition-all disabled:opacity-40"
                  aria-label={ct.sendMessage}
                >
                  <Send className="w-5 h-5 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
