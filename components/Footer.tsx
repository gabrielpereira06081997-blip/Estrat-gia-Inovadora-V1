import React from 'react';
import { TrendingUp } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-[#010208] text-center text-gray-600 text-sm">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex items-center gap-2">
            <div className="text-orange-600"><TrendingUp size={20} /></div>
            <span className="font-bold text-gray-400">Estratégia Inovadora</span>
        </div>

        <p>&copy; {new Date().getFullYear()} Estratégia Inovadora. Todos os direitos reservados.</p>
        
        <div className="flex gap-6">
            <a href="#" className="hover:text-orange-500 transition-colors">Instagram</a>
            <a href="#" className="hover:text-orange-500 transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Contato</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;