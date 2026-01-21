import React from 'react';
import { ArrowRight, Quote } from 'lucide-react';

const Authority: React.FC = () => {
  return (
    <section className="bg-[#0a0c14] border-t border-white/5 py-24 relative">
          <div className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
             <div className="mb-6 text-orange-500"><Quote size={48} className="opacity-50" /></div>
             
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
                Você não precisa tentar mais.<br />
                <span className="text-blue-500">Você precisa executar certo.</span>
             </h2>

             <div className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 leading-relaxed mb-12">
                "Negócios que crescem não dependem de sorte, tendência ou promessa milagrosa. Crescem porque operam com método, clareza e estratégia. É isso que entregamos."
             </div>

             {/* Final CTA Box */}
             <div className="bg-gradient-to-br from-blue-900/20 to-transparent border border-blue-500/20 p-8 md:p-12 rounded-xl w-full max-w-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent"></div>
                
                <h3 className="text-2xl font-bold text-white mb-2">Está pronto para sair do amadorismo?</h3>
                <p className="text-gray-400 mb-8 text-sm">Menos achismo. Mais resultado.</p>
                
                <a 
                    href="https://wa.me/message/6DBQJ5GH657BD1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full md:w-auto bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 px-8 rounded-sm transition-all flex items-center justify-center gap-3 inline-flex"
                >
                    Falar com a Estratégia Inovadora
                    <ArrowRight />
                </a>
             </div>

          </div>
    </section>
  );
};

export default Authority;