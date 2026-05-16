import React from 'react';
import { Users, Video, BarChart3, MousePointer2, Zap, Download } from 'lucide-react';

export const heroStats = [
  { icon: <Users className="w-8 h-8" />, value: '+2,000', label: 'Usuarios activos' },
  { icon: <Video className="w-8 h-8" />, value: '+15,000', label: 'Videos creados' },
  { icon: <BarChart3 className="w-8 h-8" />, value: '85%', label: 'Engagement promedio' }
];

export const testimonials = [
  { 
    name: "Alex Rivera", 
    role: "Content Creator", 
    text: "La velocidad de generación es increíble. He reducido mis tiempos de producción en un 70%." 
  },
  { 
    name: "Sarah Chen", 
    role: "Marketing Director", 
    text: "StudioIA nos permite iterar anuncios de video a una velocidad que antes era imposible." 
  },
  { 
    name: "Marco Polo", 
    role: "Filmmaker", 
    text: "Una herramienta esencial para prototipar escenas y generar contenido complementario de alta calidad." 
  }
];

export const howItWorks = [
  { 
    icon: <MousePointer2 className="w-8 h-8" />, 
    title: "1. Escribe tu idea", 
    desc: "Describe la escena que imaginas con tus propias palabras." 
  },
  { 
    icon: <Zap className="w-8 h-8" />, 
    title: "2. La IA genera", 
    desc: "Nuestros modelos procesan tu texto y crean el video en segundos." 
  },
  { 
    icon: <Download className="w-8 h-8" />, 
    title: "3. Descarga y publica", 
    desc: "Obtén tu video en alta resolución listo para tus redes." 
  }
];

export const valueProps = [
  { title: "Automatización", desc: "Producción audiovisual instantánea." },
  { title: "Velocidad", desc: "Videos listos en menos de 1 minuto." },
  { title: "Optimización", desc: "Formatos listos para TikTok y Reels." },
  { title: "Innovación", desc: "IA de vanguardia a tu servicio." }
];
