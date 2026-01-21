import React, { useState, useEffect } from 'react';
import { TrendingUp, ArrowRight, MessageSquare } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#020410]/90 backdrop-blur-md border-b border-white/5 py-3 md:py-4' : 'py-4 md:py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        
        {/* Brand */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <div className="w-8 h-8 md:w-9 md:h-9 bg-gradient-to-br from-orange-500 to-orange-700 rounded-lg flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
            <TrendingUp size={18} strokeWidth={3} className="md:w-5 md:h-5" />
          </div>
          <span className="font-bold text-lg md:text-xl tracking-tight text-white leading-tight">
            Estratégia<span className="block md:inline text-orange-500 md:ml-1 text-sm md:text-xl -mt-1 md:mt-0">Inovadora</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <a href="#hero" className="hover:text-white transition-colors">Início</a>
          <a href="#comparison" className="hover:text-white transition-colors">O Método</a>
          <a href="#solutions" className="hover:text-white transition-colors">Soluções</a>
        </div>

        {/* CTA Button - Responsive */}
        <a 
          href="https://wa.me/message/6DBQJ5GH657BD1"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-3 py-2 md:px-5 md:py-2.5 rounded-sm text-sm font-medium transition-all backdrop-blur-sm border border-white/10 group hover:border-orange-500/50 shrink-0"
        >
          <span className="hidden md:inline">Falar com consultor</span>
          <span className="md:hidden">Consultoria</span>
          <ArrowRight size={16} className="text-orange-500 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;