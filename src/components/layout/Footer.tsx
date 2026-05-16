import { Cpu, Mail, Instagram, Twitter, Linkedin, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { playClickSound } from '../../utils/sound';
import { socialLinks, navItems } from '../../data/navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const iconMap: Record<string, any> = {
    Email: <Mail className="w-5 h-5" />,
    Instagram: <Instagram className="w-5 h-5" />,
    Twitter: <Twitter className="w-5 h-5" />,
    LinkedIn: <Linkedin className="w-5 h-5" />,
  };

  return (
    <footer className="bg-black pt-24 pb-12 relative overflow-hidden border-t border-white/5">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-studio-blue/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Info */}
          <div className="space-y-6 lg:col-span-1">
            <Link to="/" onClick={playClickSound} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-studio-blue rounded-xl flex items-center justify-center glow-blue">
                <Cpu className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-black tracking-tighter">
                Studio<span className="text-rgb">IA</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Liderando la revolución creativa con inteligencia artificial avanzada. Democratizamos la producción audiovisual de alto nivel.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Explorar</h4>
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.href} 
                    onClick={playClickSound}
                    className="text-gray-400 hover:text-studio-blue transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Conecta</h4>
            <ul className="space-y-4">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-sm group"
                  >
                    <span className="text-studio-blue/60 group-hover:text-studio-blue transition-colors">
                      {iconMap[link.name]}
                    </span>
                    {link.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="space-y-6">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Novedades</h4>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Tu email..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-studio-blue/50 transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-studio-blue text-white px-4 rounded-xl text-xs font-bold hover:bg-studio-blue/90 transition-all">
                Unirse
              </button>
            </div>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-xs font-medium">
            © {currentYear} StudioIA Labs. Todos los derechos reservados.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Privacidad</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Términos</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
