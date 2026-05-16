import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video as VideoIcon, Sparkles, Download, Loader2, Trash2, X, Key, Play, Film, Wand2, Clock, Monitor, Smartphone, Square, Palette, Zap, CheckCircle2, Info, LogIn } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType, serverTimestamp, signIn } from '../../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, limit, deleteDoc, doc } from 'firebase/firestore';
import { generateVideoContent } from '../../services/aiService';
import { playClickSound } from '../../utils/sound';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Glow } from '../ui/Glow';

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

const EXAMPLES = [
  "Un gato cyberpunk conduciendo una moto por una ciudad futurista",
  "Un astronauta bailando en la superficie de Marte con la Tierra de fondo",
  "Un bosque encantado donde los árboles brillan con luz propia",
  "Una batalla épica de samuráis bajo la lluvia en un templo japonés"
];

interface VideoProject {
  id: string;
  prompt: string;
  videoUrl: string;
  resolution: string;
  aspectRatio: string;
  visualStyle: string;
  userId: string;
  createdAt: any;
  isDemo?: boolean;
}

export default function VideoEditor() {
  const [prompt, setPrompt] = useState('');
  const [resolution, setResolution] = useState<"720p" | "1080p" | "4K">("720p");
  const [aspectRatio, setAspectRatio] = useState<"16:9" | "9:16" | "1:1">("16:9");
  const [visualStyle, setVisualStyle] = useState("Cinemático");
  const [objective, setObjective] = useState("Publicidad");
  const [platform, setPlatform] = useState("TikTok");
  const [isGenerating, setIsGenerating] = useState(false);
  const [videos, setVideos] = useState<VideoProject[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoProject | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [status, setStatus] = useState('');
  const [progress, setProgress] = useState(0);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [displayedPlaceholder, setDisplayedPlaceholder] = useState('');
  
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
    }, 50);
    return () => clearInterval(typingInterval);
  }, [placeholderIndex]);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(hasKey);
      }
    };
    checkKey();
  }, []);

  const handleOpenKeyDialog = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(collection(db, 'videos'), orderBy('createdAt', 'desc'), limit(20));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const videoData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as VideoProject));
      setVideos(videoData);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'videos');
    });
    return () => unsubscribe();
  }, [auth.currentUser]);

  const generateVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !auth.currentUser) return;

    setIsGenerating(true);
    setProgress(10);
    setStatus('Iniciando generación...');
    playClickSound();

    try {
      const fullPrompt = `${prompt}. Objetivo: ${objective}. Plataforma: ${platform}. Estilo: ${visualStyle}.`;
      
      const downloadLink = await generateVideoContent({
        prompt,
        objective,
        platform,
        visualStyle,
        resolution,
        aspectRatio,
        onProgress: (newProgress, newStatus) => {
          setProgress(newProgress);
          setStatus(newStatus);
        }
      });

      
      await addDoc(collection(db, 'videos'), {
        prompt: fullPrompt,
        videoUrl: downloadLink,
        resolution,
        aspectRatio,
        visualStyle,
        userId: auth.currentUser.uid,
        createdAt: serverTimestamp(),
      });

      setPrompt('');
      setTimeout(() => { setStatus(''); setProgress(0); }, 3000);
    } catch (error) {
      console.error("Error generating video:", error);
      setStatus('Error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('¿Eliminar proyecto?')) {
      try {
        await deleteDoc(doc(db, 'videos', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `videos/${id}`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <Glow color="blue" size="xl" position="top-left" opacity={0.1} />
      <Glow color="purple" size="xl" position="bottom-right" opacity={0.1} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-studio-blue/10 border border-studio-blue/20 text-studio-blue text-xs font-black tracking-widest uppercase mb-6"
          >
            <Film className="w-4 h-4" /> Laboratorio IA
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-display font-bold mb-6 tracking-tighter"
          >
            Crea con <span className="text-rgb text-glow-viola">Veo 3.1</span>
          </motion.h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-8">
            <Card className="p-8 md:p-10" hoverEffect="none">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 bg-studio-blue rounded-2xl flex items-center justify-center glow-blue">
                  <Sparkles className="text-white w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-bold">Configuración</h2>
                  <p className="text-xs text-studio-blue font-bold uppercase tracking-widest">Motor Veo Active</p>
                </div>
              </div>

              <form onSubmit={generateVideo} className="space-y-8">
                <div className="space-y-4">
                  <label className="flex items-center gap-2 text-sm font-bold text-gray-300">
                    <Info className="w-4 h-4 text-studio-blue" /> Describe tu escena
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={displayedPlaceholder}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-3xl p-6 text-white focus:outline-none focus:border-studio-blue/50 focus:ring-4 focus:ring-studio-blue/5 transition-all resize-none h-40 text-lg placeholder:text-gray-700"
                  />
                </div>

                <div className="space-y-6">
                  {/* Resolution & Ratio */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Resolución</label>
                      <select 
                        value={resolution}
                        onChange={(e) => setResolution(e.target.value as any)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs font-bold focus:outline-none focus:border-studio-blue"
                      >
                        <option value="720p">720p HD</option>
                        <option value="1080p">1080p Full HD</option>
                        <option value="4K">4K Ultra HD</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Relación</label>
                      <select 
                        value={aspectRatio}
                        onChange={(e) => setAspectRatio(e.target.value as any)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs font-bold focus:outline-none focus:border-studio-blue"
                      >
                        <option value="16:9">16:9 Horizontal</option>
                        <option value="9:16">9:16 Vertical</option>
                        <option value="1:1">1:1 Cuadrado</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Estilo Visual</label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Cinemático", "Realista", "Animación", "Futurista"].map((style) => (
                        <button
                          key={style}
                          type="button"
                          onClick={() => setVisualStyle(style)}
                          className={`px-4 py-3 rounded-xl text-xs font-bold transition-all border ${
                            visualStyle === style 
                            ? 'bg-studio-blue/20 border-studio-blue text-studio-blue' 
                            : 'bg-white/5 border-white/10 text-gray-400 hover:border-studio-blue/30'
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {!auth.currentUser ? (
                  <Button onClick={signIn} className="w-full" size="xl" glow leftIcon={<LogIn className="w-5 h-5" />}>
                    Conectar para empezar
                  </Button>
                ) : !hasApiKey ? (
                  <Button onClick={handleOpenKeyDialog} variant="outline" className="w-full" size="xl" leftIcon={<Key className="w-5 h-5" />}>
                    Configurar API Key
                  </Button>
                ) : (
                  <Button 
                    type="submit" 
                    disabled={isGenerating || !prompt.trim()} 
                    className="w-full" 
                    size="xl" 
                    glow 
                    isLoading={isGenerating}
                    leftIcon={!isGenerating && <Play className="w-5 h-5 fill-current" />}
                  >
                    Generar Video
                  </Button>
                )}
              </form>

              {isGenerating && (
                <div className="mt-8 space-y-3">
                  <div className="flex justify-between text-[10px] font-black text-studio-blue uppercase">
                    <span>{status}</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-studio-blue" 
                      animate={{ width: `${progress}%` }} 
                    />
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Gallery */}
          <div className="lg:col-span-7 space-y-10">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-2xl font-display font-bold">Tus Proyectos</h3>
              <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                Cloud Sync Active
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Video de Ejemplo Destacado */}
              <Card 
                className="p-0 overflow-hidden group aspect-video cursor-pointer col-span-full shadow-2xl shadow-studio-blue/20 border-studio-blue/30"
                hoverEffect="scale"
                onClick={() => setSelectedVideo({
                  id: 'demo-featured',
                  prompt: 'Ejemplo de Generación: Paisaje cinemático futurista con alto nivel de detalle y movimiento fluido.',
                  videoUrl: 'https://kdoyyyrlhtfpyhlwqtwm.supabase.co/storage/v1/object/sign/EditorVideo/Image_with_movement_202604191611.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yNDdkNmFmNi0xM2Y4LTQ2M2QtODYxOC1jZWI3ZDIxMDUyYmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJFZGl0b3JWaWRlby9JbWFnZV93aXRoX21vdmVtZW50XzIwMjYwNDE5MTYxMS5tcDQiLCJpYXQiOjE3Nzg5NDg2ODgsImV4cCI6MjA2Mjc3MjY4OH0.nLvT5fZjrpA-yj6aOaC53ZsVlCzZX9gFnpR4Uv2yLgg',
                  resolution: '4K',
                  aspectRatio: '16:9',
                  visualStyle: 'Cinemático',
                  isDemo: true,
                  userId: 'system',
                  createdAt: new Date()
                })}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent z-10" />
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity"
                  src="https://kdoyyyrlhtfpyhlwqtwm.supabase.co/storage/v1/object/sign/EditorVideo/Image_with_movement_202604191611.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yNDdkNmFmNi0xM2Y4LTQ2M2QtODYxOC1jZWI3ZDIxMDUyYmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJFZGl0b3JWaWRlby9JbWFnZV93aXRoX21vdmVtZW50XzIwMjYwNDE5MTYxMS5tcDQiLCJpYXQiOjE3Nzg5NDg2ODgsImV4cCI6MjA2Mjc3MjY4OH0.nLvT5fZjrpA-yj6aOaC53ZsVlCzZX9gFnpR4Uv2yLgg"
                />
                
                <div className="absolute top-6 left-6 z-20 flex gap-2">
                  <div className="px-3 py-1 bg-studio-blue rounded-full text-[10px] font-bold text-white uppercase tracking-widest shadow-lg shadow-studio-blue/40">
                    Ejemplo IA
                  </div>
                  <div className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase tracking-widest border border-white/10">
                    Veo 3.1
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                  <h4 className="text-xl font-display font-bold text-white mb-2 group-hover:text-studio-blue transition-colors">Paisaje Cinemático Futurista</h4>
                  <p className="text-sm text-gray-400 line-clamp-2">Explora las capacidades de nuestra IA con este ejemplo.</p>
                  
                  <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase">
                        <Monitor className="w-3 h-3" /> 4K
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase">
                        <Sparkles className="w-3 h-3" /> Ultra Quality
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-studio-blue flex items-center justify-center text-white shadow-lg shadow-studio-blue/40">
                      <Play className="w-4 h-4 fill-current ml-1" />
                    </div>
                  </div>
                </div>
              </Card>

              {videos.map((video) => (
                <Card 
                  key={video.id} 
                  className="p-0 overflow-hidden group aspect-video cursor-pointer"
                  hoverEffect="scale"
                  onClick={() => setSelectedVideo(video)}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent z-10" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all z-0">
                    <Play className="w-10 h-10 text-white fill-current opacity-50 group-hover:opacity-100 transition-all" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <p className="text-xs font-bold text-white line-clamp-1 mb-2 group-hover:text-studio-blue transition-colors">
                      {video.prompt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">
                        {video.resolution} • {video.visualStyle}
                      </span>
                      <button 
                        onClick={(e) => handleDelete(video.id, e)}
                        className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}

              {videos.length === 0 && !isGenerating && (
                <div className="col-span-full py-32 text-center border-2 border-dashed border-white/5 rounded-[3rem]">
                  <VideoIcon className="w-16 h-16 text-gray-800 mx-auto mb-4" />
                  <p className="text-gray-600 font-bold">No hay videos generados aún.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl"
          >
            <Card className="max-w-5xl w-full p-0 overflow-hidden relative border-white/10" hoverEffect="none">
              <button onClick={() => setSelectedVideo(null)} className="absolute top-6 right-6 z-50 p-2 bg-black/50 rounded-full hover:bg-studio-blue transition-all">
                <X className="w-6 h-6" />
              </button>
              <div className="grid grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2 aspect-video bg-black flex items-center justify-center border-r border-white/5">
                  <video src={selectedVideo.videoUrl} controls autoPlay className="w-full h-full object-contain" />
                </div>
                <div className="p-10 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-black text-studio-blue uppercase tracking-[0.2em] mb-4">Detalles del Proyecto</h4>
                    <p className="text-lg text-white font-medium mb-6 leading-relaxed">{selectedVideo.prompt}</p>
                    <div className="grid grid-cols-2 gap-4 text-[10px] font-bold text-gray-500 uppercase">
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                        <span className="block mb-1">Calidad</span>
                        <span className="text-white">{selectedVideo.resolution}</span>
                      </div>
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                        <span className="block mb-1">Ratio</span>
                        <span className="text-white">{selectedVideo.aspectRatio}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-10 space-y-3">
                    <Button className="w-full" glow leftIcon={<Download className="w-5 h-5" />}>Descargar</Button>
                    <Button variant="outline" className="w-full" onClick={() => setSelectedVideo(null)}>Cerrar</Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
