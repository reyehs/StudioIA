import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, Loader2, Sparkles } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType, serverTimestamp, signIn } from '../../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { generateChatResponse } from '../../services/gemini';
import ReactMarkdown from 'react-markdown';
import { Button } from '../ui/Button';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auth.currentUser || !isOpen) return;
    const path = `users/${auth.currentUser.uid}/messages`;
    const q = query(collection(db, path), orderBy('timestamp', 'asc'), limit(50));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMessages(msgs);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    });
    return () => unsubscribe();
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !auth.currentUser || isLoading) return;

    const userMsg = message.trim();
    setMessage('');
    setIsLoading(true);
    const path = `users/${auth.currentUser.uid}/messages`;

    try {
      await addDoc(collection(db, path), {
        userId: auth.currentUser.uid,
        role: 'user',
        content: userMsg,
        timestamp: serverTimestamp(),
      });
      const history = messages.map(m => ({
        role: m.role as "user" | "model",
        parts: [{ text: m.content }]
      }));
      const aiResponse = await generateChatResponse(userMsg, history);
      await addDoc(collection(db, path), {
        userId: auth.currentUser.uid,
        role: 'model',
        content: aiResponse,
        timestamp: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.9, y: 20, filter: 'blur(10px)' }}
            className="mb-6 w-[350px] md:w-[420px] h-[600px] glass backdrop-blur-2xl rounded-[2.5rem] flex flex-col overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-white/10"
          >
            {/* Header */}
            <div className="p-6 bg-studio-blue flex items-center justify-between relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm tracking-tight text-white">Asistente StudioIA</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">Neural Link Active</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-2 hover:bg-white/10 rounded-full transition-colors relative z-10"
              >
                <X className="w-5 h-5 text-white/70 hover:text-white" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-studio-dark/30">
              {messages.length === 0 && (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/5">
                    <Sparkles className="w-10 h-10 text-studio-blue/30" />
                  </div>
                  <p className="text-gray-500 font-medium px-10 leading-relaxed">
                    Hola. Soy tu asistente creativo. ¿En qué puedo ayudarte hoy?
                  </p>
                </div>
              )}
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                    ? 'bg-studio-blue text-white rounded-tr-none shadow-lg shadow-studio-blue/10' 
                    : 'bg-white/5 text-gray-200 rounded-tl-none border border-white/10'
                  }`}>
                    <div className="prose prose-invert prose-sm max-w-none">
                      <ReactMarkdown>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/10">
                    <div className="flex gap-1.5">
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-studio-blue rounded-full" />
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-studio-blue rounded-full" />
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-studio-blue rounded-full" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-6 border-t border-white/5 bg-studio-dark/50 backdrop-blur-md">
              {!auth.currentUser ? (
                <Button onClick={signIn} className="w-full" size="sm">Inicia sesión para chatear</Button>
              ) : (
                <div className="relative group">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escribe tu mensaje..."
                    className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-4 px-6 pr-14 text-sm focus:outline-none focus:border-studio-blue/50 focus:ring-4 focus:ring-studio-blue/5 transition-all placeholder:text-gray-600"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !message.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-studio-blue rounded-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-30 shadow-lg shadow-studio-blue/20"
                  >
                    <Send className="w-5 h-5 text-white" />
                  </button>
                </div>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-[1.75rem] flex items-center justify-center shadow-2xl transition-all duration-500 relative group ${
          isOpen ? 'bg-studio-dark border border-white/10 rotate-90' : 'bg-studio-blue glow-blue'
        }`}
      >
        {isOpen ? <X className="w-7 h-7 text-white" /> : <MessageSquare className="w-7 h-7 text-white" />}
        {!isOpen && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-studio-blue rounded-full border-4 border-studio-deep flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          </div>
        )}
      </motion.button>
    </div>
  );
}
