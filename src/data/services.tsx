import React from 'react';
import { Video, Scissors, Wand2, Music, Layers, Globe } from 'lucide-react';

export interface Service {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  includes: string[];
  ideal?: string;
  result?: string;
  color: string;
  image: string;
}

export const services: Service[] = [
  {
    id: 'gen-video',
    icon: <Video className="w-12 h-12" />,
    title: 'GENERACIÓN DE VIDEO CON IA',
    description: 'Convierte tus ideas en escenas cinematográficas sin necesidad de grabación. Describe lo que imaginas y nuestra IA lo transforma en contenido visual de alto impacto.',
    includes: [
      'Creación de escenas desde texto (text-to-video)',
      'Estilos cinematográficos personalizados',
      'Generación rápida y escalable'
    ],
    ideal: 'publicidad, redes sociales, storytelling',
    color: 'from-blue-600/20 to-studio-blue/20',
    image: 'https://picsum.photos/seed/ai-video/800/600',
  },
  {
    id: 'smart-edit',
    icon: <Scissors className="w-12 h-12" />,
    title: 'EDICIÓN INTELIGENTE',
    description: 'Automatizamos el proceso de edición para que tu contenido tenga ritmo, impacto y coherencia visual.',
    includes: [
      'Cortes automáticos optimizados',
      'Transiciones dinámicas',
      'Adaptación al ritmo musical o narrativo'
    ],
    ideal: 'creadores, marcas y contenido viral',
    color: 'from-cyan-600/20 to-blue-600/20',
    image: 'https://picsum.photos/seed/smart-edit/800/600',
  },
  {
    id: 'post-prod',
    icon: <Wand2 className="w-12 h-12" />,
    title: 'POST-PRODUCCIÓN CON IA',
    description: 'Lleva tus videos a un nivel profesional con herramientas avanzadas impulsadas por inteligencia artificial.',
    includes: [
      'Corrección de color automática',
      'Eliminación de objetos no deseados',
      'Efectos visuales inteligentes'
    ],
    result: 'videos más limpios, atractivos y profesionales',
    color: 'from-purple-600/20 to-indigo-600/20',
    image: 'https://picsum.photos/seed/ai-post/800/600',
  },
  {
    id: 'sound-design',
    icon: <Music className="w-12 h-12" />,
    title: 'DISEÑO SONORO INTELIGENTE',
    description: 'El sonido también comunica. Creamos experiencias auditivas que elevan el impacto de tu video.',
    includes: [
      'Música generada por IA',
      'Efectos de sonido sincronizados',
      'Ajuste automático de audio'
    ],
    ideal: 'anuncios, cine digital y contenido inmersivo',
    color: 'from-emerald-600/20 to-teal-600/20',
    image: 'https://picsum.photos/seed/ai-sound/800/600',
  },
  {
    id: 'upscaling',
    icon: <Layers className="w-12 h-12" />,
    title: 'ESCALADO Y MEJORA 4K',
    description: 'Recupera y mejora la calidad de tus videos antiguos o de baja resolución.',
    includes: [
      'Escalado a 4K con IA',
      'Mejora de nitidez y detalle',
      'Reducción de ruido'
    ],
    result: 'Convierte contenido básico en material profesional',
    color: 'from-orange-600/20 to-red-600/20',
    image: 'https://picsum.photos/seed/ai-4k/800/600',
  },
  {
    id: 'subtitles',
    icon: <Globe className="w-12 h-12" />,
    title: 'SUBTÍTULOS Y MULTIIDIOMA',
    description: 'Haz que tu contenido llegue a una audiencia global sin esfuerzo.',
    includes: [
      'Subtítulos automáticos precisos',
      'Traducción a más de 50 idiomas',
      'Voces generadas con tono natural'
    ],
    ideal: 'expansión internacional y redes sociales',
    color: 'from-pink-600/20 to-rose-600/20',
    image: 'https://picsum.photos/seed/ai-global/800/600',
  },
];
