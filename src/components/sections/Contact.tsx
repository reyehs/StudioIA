import { motion } from 'framer-motion';
import { Mail, Instagram, Linkedin, MessageSquare, Calendar, Video, Sparkles, LogIn, ArrowRight, Globe, Phone, Send } from 'lucide-react';
import { useState, useEffect } from 'react';
import { signIn } from '../../firebase';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Glow } from '../ui/Glow';

const EXAMPLES = [
  "Un anuncio futurista de una marca de ropa con estética cyberpunk",
  "Un cortometraje emocional sobre un robot que descubre la naturaleza",
  "Un video promocional para un restaurante de lujo con tomas macro",
  "Una intro dinámica para un canal de gaming con efectos de partículas"
];

export default function Contact() {
  const [vision, setVision] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayedPlaceholder, setDisplayedPlaceholder] = useState('');

  // Typing effect for placeholder
  useEffect(() => {
    let charIndex = 0;
    const currentExample = EXAMPLES[placeholderIndex];
    
    const typingInterval = setInterval(() => {
      if (charIndex <= currentExample.length) {
        setDisplayedPlaceholder(currentExample.substring(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setPlaceholderIndex((prev) => (prev + 1) % EXAMPLES.length);
        }, 3000);
      }
    }, 40);

    return () => clearInterval(typingInterval);
  }, [placeholderIndex]);

  return (
    <section id="contacto" className="py-32 bg-black relative overflow-hidden min-h-screen flex items-center">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 neural-bg opacity-5" />
        <Glow color="blue" size="xl" position="top-right" opacity={0.1} />
        <Glow color="purple" size="xl" position="bottom-left" opacity={0.1} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-studio-blue text-xs font-black tracking-widest uppercase mb-8 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Cuéntanos tu visión</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-8xl font-display font-bold mb-8 tracking-tighter"
          >
            ¿Qué quieres <span className="text-rgb text-glow-viola">crear?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gray-400 max-w-3xl mx-auto text-xl md:text-2xl leading-relaxed"
          >
            Si tienes una idea compleja o buscas una solución a medida, cuéntanos tu visión y nuestro equipo te ayudará a hacerla realidad.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Briefing Form */}
          <Card className="p-8 md:p-12 space-y-10" hoverEffect="none">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-studio-blue/10 rounded-2xl flex items-center justify-center border border-studio-blue/20 shadow-lg shadow-studio-blue/5">
                <MessageSquare className="text-studio-blue w-7 h-7" />
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-bold">Describe tu proyecto</h3>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-widest px-1">¿Cuál es tu visión?</label>
                <textarea
                  value={vision}
                  onChange={(e) => setVision(e.target.value)}
                  placeholder={displayedPlaceholder}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-[2rem] p-8 text-white focus:outline-none focus:border-studio-blue/50 focus:ring-4 focus:ring-studio-blue/5 transition-all resize-none h-48 text-lg placeholder:text-gray-700"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Tu Nombre</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-studio-blue/50 transition-all"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Tu Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-studio-blue/50 transition-all"
                  />
                </div>
              </div>

              <Button size="xl" glow className="w-full py-6 text-xl" rightIcon={<Send className="w-6 h-6" />}>
                Enviar Propuesta
              </Button>
            </div>
          </Card>

          {/* Right Column: CTA + Info */}
          <div className="space-y-8">
            <Card className="bg-studio-blue/5 border-studio-blue/20" hoverEffect="glow">
              <h3 className="text-xl font-display font-bold mb-8 flex items-center gap-3">
                <Video className="text-studio-blue w-6 h-6" /> Genera o Conecta
              </h3>
              <div className="space-y-6">
                <Button size="lg" className="w-full" glow rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Crear mi Video con IA
                </Button>
                <div className="relative flex items-center py-4">
                  <div className="flex-grow border-t border-white/5"></div>
                  <span className="flex-shrink mx-4 text-xs font-black text-gray-600 uppercase tracking-[0.3em]">O</span>
                  <div className="flex-grow border-t border-white/5"></div>
                </div>
                <Button variant="outline" size="lg" className="w-full" onClick={signIn} leftIcon={<LogIn className="w-5 h-5" />}>
                  Iniciar sesión
                </Button>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8" hoverEffect="scale">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10">
                  <Calendar className="text-studio-blue w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-lg mb-3">Asesoría</h4>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">¿Proyectos a gran escala? Agendemos una llamada.</p>
                <Button variant="ghost" size="sm" className="w-full border border-white/5" leftIcon={<Phone className="w-4 h-4" />}>
                  Agendar
                </Button>
              </Card>

              <Card className="p-8" hoverEffect="scale">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10">
                  <MessageSquare className="text-studio-blue w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-lg mb-3">Soporte</h4>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">Habla con nuestro equipo técnico en tiempo real.</p>
                <Button variant="ghost" size="sm" className="w-full border border-white/5">
                  Abrir Chat
                </Button>
              </Card>
            </div>
          </div>
        </div>

        {/* Quick Connection Footer */}
        <div className="mt-32 pt-16 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: 'Email', value: 'reyessh14@gmail.com', icon: <Mail className="w-4 h-4" /> },
            { label: 'Instagram', value: '@studioia', icon: <Instagram className="w-4 h-4" /> },
            { label: 'LinkedIn', value: 'StudioIA', icon: <Linkedin className="w-4 h-4" /> },
            { label: 'Global', value: 'studioia.ai', icon: <Globe className="w-4 h-4" /> },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-2"
            >
              <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest flex items-center gap-2">
                {item.icon} {item.label}
              </span>
              <a href="#" className="text-lg font-bold hover:text-studio-blue transition-colors">{item.value}</a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
