import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { services } from '../../data/services';
import { Card } from '../ui/Card';
import { Glow } from '../ui/Glow';

export default function Services() {
  const imageUrl = "/services-bg.png";

  return (
    <section id="servicios" className="py-32 bg-black relative overflow-hidden min-h-screen flex items-center">
      {/* Image Background Layered */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={imageUrl}
          alt=""
          className="w-full h-full object-cover object-center opacity-100 transform-gpu"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 via-50% to-black/90" />
        <Glow color="blue" opacity={0.15} position="center" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-display font-bold mb-6 tracking-tight"
          >
            Soluciones de <span className="text-rgb text-glow-viola">IA</span> para video
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Combinamos tecnología avanzada y creatividad para ofrecer resultados profesionales en tiempo récord.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.id} 
              delay={index * 0.1}
              className="flex flex-col h-full"
            >
              <div className="mb-8 text-studio-blue w-fit p-4 bg-studio-blue/10 rounded-[1.5rem] border border-studio-blue/20">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-studio-blue transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>

              <div className="space-y-3 mt-auto pt-6 border-t border-white/5">
                {service.includes.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-studio-blue" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
