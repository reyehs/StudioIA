import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2, Play, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { playClickSound } from '../../utils/sound';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Glow } from '../ui/Glow';
import { heroStats, testimonials, howItWorks, valueProps } from '../../data/hero';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-black">
      {/* Hero Main Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Dynamic Backgrounds */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Glow color="blue" size="xl" position="top-left" opacity={0.1} />
          <Glow color="purple" size="xl" position="bottom-right" opacity={0.1} />
          
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-20 blur-[100px] scale-125 transform-gpu will-change-transform"
          >
            <source src="https://kdoyyyrlhtfpyhlwqtwm.supabase.co/storage/v1/object/sign/EditorVideo/anima_esta_imagen_202605091059.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yNDdkNmFmNi0xM2Y4LTQ2M2QtODYxOC1jZWI3ZDIxMDUyYmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJFZGl0b3JWaWRlby9hbmltYV9lc3RhX2ltYWdlbl8yMDI2MDUwOTEwNTkubXA0IiwiaWF0IjoxNzc4OTQ4NjI3LCJleHAiOjIwNjI3NzI2Mjd9.xT1Z7uQnQcPp3qghW9rvdrcful1jqqcMhb3rdyhvYqg" type="video/mp4" />
          </video>

          <div className="absolute inset-0 w-full h-full bg-black">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center opacity-80 transform-gpu will-change-transform"
              style={{ filter: 'contrast(1.0) brightness(0.9) saturate(1.0) drop-shadow(0 0 10px rgba(0,0,0,0.5))' }}
            >
              <source src="https://kdoyyyrlhtfpyhlwqtwm.supabase.co/storage/v1/object/sign/EditorVideo/anima_esta_imagen_202605091059.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yNDdkNmFmNi0xM2Y4LTQ2M2QtODYxOC1jZWI3ZDIxMDUyYmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJFZGl0b3JWaWRlby9hbmltYV9lc3RhX2ltYWdlbl8yMDI2MDUwOTEwNTkubXA0IiwiaWF0IjoxNzc4OTQ4NjI3LCJleHAiOjIwNjI3NzI2Mjd9.xT1Z7uQnQcPp3qghW9rvdrcful1jqqcMhb3rdyhvYqg" type="video/mp4" />
            </video>
            {/* Overlay to hide artifacts */}
            <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]"></div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 via-50% to-black/90" />
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black via-black/90 to-transparent z-10" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center mt-[-5vh]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-studio-blue text-xs font-bold mb-10 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="uppercase tracking-widest">Nueva era de edición inteligente</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-8xl font-display font-bold tracking-tight mb-8 leading-[1.05] text-white"
          >
            Crea videos <span className="text-rgb text-glow-viola">cinematográficos</span> con IA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Genera contenido profesional en minutos. Sin cámaras, sin equipos costosos, solo tu creatividad potenciada por IA.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/proyectos" onClick={playClickSound}>
              <Button size="xl" glow rightIcon={<ArrowRight className="w-6 h-6" />}>
                Empieza gratis
              </Button>
            </Link>
            <Link to="/servicios" onClick={playClickSound}>
              <Button variant="outline" size="xl">
                Ver servicios
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-studio-blue to-transparent" />
        </motion.div>
      </section>

      {/* Como Funciona Section */}
      <section className="py-32 relative z-10 bg-black">
        <Glow color="blue" opacity={0.05} position="center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-6 text-white group-hover:text-rgb transition-colors duration-500">Cómo funciona</h2>
            <p className="text-gray-400 text-lg">De la idea a la pantalla en 3 simples pasos.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {howItWorks.map((step, i) => (
              <div key={i} className="text-center group">
                <div className="w-24 h-24 bg-studio-blue/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-studio-blue/20 group-hover:scale-110 group-hover:border-studio-blue/50 transition-all duration-500 shadow-xl shadow-studio-blue/5">
                  <div className="text-studio-blue">{step.icon}</div>
                </div>
                <h3 className="text-2xl font-display font-bold mb-4 text-white">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed text-lg">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valor Diferencial Section */}
      <section className="py-32 relative z-10 bg-studio-dark/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-6 text-white group-hover:text-rgb transition-colors duration-500">¿Por qué elegirnos?</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Resultados profesionales sin la complejidad técnica.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((item, i) => (
              <Card key={i} delay={i * 0.1} hoverEffect="glow" className="text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-studio-blue/10 rounded-2xl flex items-center justify-center mb-8 border border-studio-blue/20">
                  <Zap className="w-8 h-8 text-studio-blue" />
                </div>
                <h3 className="text-xl font-display font-bold mb-4 text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-32 relative z-10 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-32">
            {heroStats.map((stat, i) => (
              <div key={i} className="text-center p-12 rounded-[3rem] glass bg-white/[0.01] border-white/5">
                <div className="text-studio-blue mb-6 flex justify-center">{stat.icon}</div>
                <div className="text-5xl font-bold text-white mb-3">{stat.value}</div>
                <div className="text-gray-500 uppercase tracking-widest text-xs font-black">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <Card key={i} delay={i * 0.1} variant="glass" hoverEffect="scale" className="relative group overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Star className="w-20 h-20 fill-studio-blue text-studio-blue" />
                </div>
                <div className="flex gap-1 text-studio-blue mb-8">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-300 italic mb-10 text-lg leading-relaxed relative z-10">"{testimonial.text}"</p>
                <div className="flex items-center gap-4 border-t border-white/5 pt-8">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-studio-blue to-purple-600 p-[1px]">
                    <div className="w-full h-full rounded-full bg-studio-dark flex items-center justify-center text-white font-bold">
                      {testimonial.name[0]}
                    </div>
                  </div>
                  <div>
                    <div className="font-display font-bold text-white text-lg">{testimonial.name}</div>
                    <div className="text-xs text-studio-blue uppercase tracking-tighter font-bold">{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 relative z-10 bg-black border-t border-white/5 overflow-hidden">
        <Glow color="purple" opacity={0.15} size="xl" position="center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-8xl font-display font-bold tracking-tighter mb-12 text-white"
          >
            ¿Listo para <span className="text-rgb text-glow-viola">crear</span>?
          </motion.h2>
          <p className="text-xl md:text-2xl text-gray-400 mb-16 max-w-2xl mx-auto leading-relaxed">
            Únete a miles de creadores que ya están transformando sus ideas con IA.
          </p>
          
          <Link to="/proyectos" onClick={playClickSound}>
            <Button size="xl" glow className="px-16 py-8 text-2xl shadow-2xl shadow-studio-blue/40">
              Empezar ahora
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
