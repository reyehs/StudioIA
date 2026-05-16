import { useEffect, useState, Component, ErrorInfo, ReactNode, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Chatbot from './components/layout/Chatbot';
import { auth, db } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDocFromServer } from 'firebase/firestore';
import { playTransitionSound } from './utils/sound';

// Lazy load pages for performance
const Hero = lazy(() => import('./components/sections/Hero'));
const Services = lazy(() => import('./components/sections/Services'));
const VideoEditor = lazy(() => import('./components/sections/VideoEditor'));
const Contact = lazy(() => import('./components/sections/Contact'));

// Loading component for Suspense
const PageLoader = () => (
  <div className="min-h-screen bg-studio-deep flex items-center justify-center">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      className="w-12 h-12 border-4 border-studio-blue border-t-transparent rounded-full glow-blue"
    />
  </div>
);

// Error Boundary for Firestore and App errors
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean, errorInfo: string }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, errorInfo: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorInfo: error.message || String(error) };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-studio-deep flex items-center justify-center p-4">
          <div className="glass p-8 rounded-3xl border-red-500/20 max-w-md w-full text-center">
            <h2 className="text-2xl font-bold text-red-500 mb-4">Algo salió mal</h2>
            <p className="text-gray-400 mb-6 text-sm">
              {this.state.errorInfo.includes('client is offline') 
                ? "Error de conexión con Firebase. Por favor revisa la configuración."
                : "Ha ocurrido un error inesperado en la aplicación."}
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-studio-blue rounded-full font-bold glow-blue"
            >
              Reintentar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Layout component to handle route transitions and sounds
function AppLayout({ children, title }: { children: ReactNode, title: string }) {
  const location = useLocation();

  useEffect(() => {
    document.title = `${title} | StudioIA`;
    playTransitionSound();
    window.scrollTo(0, 0);
  }, [location.pathname, title]);

  return (
    <div className="relative min-h-screen bg-studio-deep selection:bg-studio-blue/30 overflow-x-hidden">
      <Navbar />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
        <Footer />
      </main>

      <Chatbot />
    </div>
  );
}

export default function App() {
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, () => {
      setIsAuthReady(true);
    });

    // Test Firestore connection
    const testConnection = async () => {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration.");
        }
      }
    };
    testConnection();

    return () => unsubscribe();
  }, []);

  if (!isAuthReady) return <PageLoader />;

  return (
    <ErrorBoundary>
      <Router>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<AppLayout title="Inicio"><Hero /></AppLayout>} />
            <Route path="/servicios" element={<AppLayout title="Servicios"><Services /></AppLayout>} />
            <Route path="/proyectos" element={<AppLayout title="Crear Proyectos"><VideoEditor /></AppLayout>} />
            <Route path="/contacto" element={<AppLayout title="Contacto"><Contact /></AppLayout>} />
          </Routes>
        </Suspense>
      </Router>
    </ErrorBoundary>
  );
}

