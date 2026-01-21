import React from 'react';
import { XCircle, CheckCircle, TrendingDown, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';

const Comparison: React.FC = () => {
  return (
    <section id="comparison" className="py-24 relative bg-[#020410]">
       {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-1/2 h-full bg-gradient-to-r from-red-900/5 to-transparent pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-20">
           <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
             A diferença entre <span className="text-gray-500 line-through decoration-red-500/50">sobreviver</span> e <span className="text-orange-500">liderar</span>.
           </h2>
           <p className="text-gray-400 text-lg max-w-2xl mx-auto">
             A maioria das empresas opera no caos. Nós trazemos a ordem.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            
            {/* The Problem Side */}
            <div className="bg-[#0f0f0f] border border-white/5 rounded-sm p-8 md:p-12 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 grayscale">
                    <AlertTriangle size={120} />
                </div>
                
                <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-8 border-b border-white/5 pb-6">
                        <div className="text-gray-500"><TrendingDown size={32} /></div>
                        <h3 className="text-2xl font-bold text-gray-300">Sem Estratégia Inovadora</h3>
                    </div>
                    
                    <ul className="space-y-6">
                        <li className="flex gap-4 items-start">
                            <XCircle className="text-red-500/50 shrink-0 mt-1" size={20} />
                            <p className="text-gray-500">Tentativa e erro constante, queimando caixa.</p>
                        </li>
                        <li className="flex gap-4 items-start">
                             <XCircle className="text-red-500/50 shrink-0 mt-1" size={20} />
                             <p className="text-gray-500">Dinheiro investido sem retorno previsível.</p>
                        </li>
                        <li className="flex gap-4 items-start">
                             <XCircle className="text-red-500/50 shrink-0 mt-1" size={20} />
                             <p className="text-gray-500">Falta de posicionamento e autoridade no mercado.</p>
                        </li>
                        <li className="flex gap-4 items-start">
                             <XCircle className="text-red-500/50 shrink-0 mt-1" size={20} />
                             <p className="text-gray-500">Vendas instáveis e crescimento travado.</p>
                        </li>
                         <li className="flex gap-4 items-start">
                             <XCircle className="text-red-500/50 shrink-0 mt-1" size={20} />
                             <p className="text-gray-500">Decisões baseadas puramente em "achismo".</p>
                        </li>
                    </ul>
                </div>
            </div>

            {/* The Solution Side */}
            <div className="bg-[#0f172a] border border-blue-500/20 rounded-sm p-8 md:p-12 relative overflow-hidden shadow-[0_0_50px_-20px_rgba(59,130,246,0.2)]">
                {/* Glows */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/20 blur-[80px] rounded-full pointer-events-none"></div>
                
                <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-8 border-b border-blue-500/20 pb-6">
                        <div className="text-orange-500"><TrendingUp size={32} /></div>
                        <h3 className="text-2xl font-bold text-white">Com Estratégia Inovadora</h3>
                    </div>
                    
                    <ul className="space-y-6">
                        <li className="flex gap-4 items-start">
                            <CheckCircle className="text-orange-500 shrink-0 mt-1" size={20} />
                            <div>
                                <h4 className="font-bold text-white">Crescimento estruturado</h4>
                                <p className="text-blue-200/60 text-sm">Escalabilidade com previsibilidade.</p>
                            </div>
                        </li>
                         <li className="flex gap-4 items-start">
                            <CheckCircle className="text-orange-500 shrink-0 mt-1" size={20} />
                             <div>
                                <h4 className="font-bold text-white">Estratégia comercial clara</h4>
                                <p className="text-blue-200/60 text-sm">Processos definidos que convertem.</p>
                            </div>
                        </li>
                         <li className="flex gap-4 items-start">
                            <CheckCircle className="text-orange-500 shrink-0 mt-1" size={20} />
                             <div>
                                <h4 className="font-bold text-white">Posicionamento forte</h4>
                                <p className="text-blue-200/60 text-sm">Sua marca como referência no setor.</p>
                            </div>
                        </li>
                         <li className="flex gap-4 items-start">
                            <CheckCircle className="text-orange-500 shrink-0 mt-1" size={20} />
                             <div>
                                <h4 className="font-bold text-white">Marketing & Vendas integrados</h4>
                                <p className="text-blue-200/60 text-sm">Uma máquina única de receita.</p>
                            </div>
                        </li>
                        <li className="flex gap-4 items-start">
                            <CheckCircle className="text-orange-500 shrink-0 mt-1" size={20} />
                             <div>
                                <h4 className="font-bold text-white">Inteligência de Dados</h4>
                                <p className="text-blue-200/60 text-sm">Decisões guiadas por método.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

        </div>

    
      </div>
    </section>
  );
};

export default Comparison;