import React from 'react';
import { Target, BarChart2, Briefcase, ChevronRight, Rocket, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="pt-28 md:pt-40 pb-16 md:pb-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col items-center text-center relative z-10">
        
        {/* Badge */}
        <div className="mb-6 md:mb-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-[10px] md:text-xs font-bold tracking-widest text-orange-400 uppercase">Metodologia Validada</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 md:mb-8 leading-[1.1] max-w-5xl mx-auto">
          Pare de tentar no escuro.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500">
            Comece a crescer
          </span> com<br />
          estratégia comprovada.
        </h1>

        {/* Subtitle */}
        <p className="text-base md:text-xl text-gray-400 max-w-3xl mx-auto mb-6 leading-relaxed px-2">
          Se você é empresário e já cansou de testar ideias, gastar dinheiro à toa e não ver resultado real, a <strong className="text-white">Estratégia Inovadora</strong> existe para mudar esse jogo.
        </p>

        <p className="hidden md:block text-sm md:text-base text-gray-500 max-w-2xl mx-auto mb-10 border-l-2 border-orange-500/50 pl-4 text-left md:text-center italic">
          "Horas de pesquisa, cursos, tentativas frustradas, anúncios que não convertem. O problema não é falta de esforço — é falta de estratégia."
        </p>

        {/* CTA */}
        <div className="flex flex-col items-center gap-4 w-full md:w-auto">
          <a 
            href="https://wa.me/message/6DBQJ5GH657BD1"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-bold py-4 px-8 md:py-5 md:px-12 rounded-sm shadow-[0_0_50px_-15px_rgba(249,115,22,0.5)] transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 text-base md:text-lg uppercase tracking-wide"
          >
            Quero crescer com método
            <ChevronRight size={20} />
          </a>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-xs text-gray-500 font-medium tracking-wide">
             <span className="flex items-center gap-1"><Target size={12} className="text-blue-500" /> Resultados reais</span>
             <span className="flex items-center gap-1"><BarChart2 size={12} className="text-blue-500" /> Estratégia</span>
             <span className="flex items-center gap-1"><Briefcase size={12} className="text-blue-500" /> Execução profissional</span>
          </div>
        </div>

        {/* Dashboard Visual Mockup */}
        <div className="mt-16 md:mt-24 relative w-full max-w-5xl mx-auto">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-blue-600/10 blur-[60px] rounded-full -z-10"></div>
            
            <div className="relative rounded-xl border border-white/10 bg-[#0f172a]/80 backdrop-blur-xl shadow-2xl overflow-hidden p-1 ring-1 ring-white/5">
                
                {/* Fixed Shadow/Gradient - moved behind content with correct z-index and pointer-events */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020410] via-transparent to-transparent z-10 h-1/3 bottom-0 pointer-events-none"></div>

                {/* Fake Browser Header */}
                <div className="h-8 bg-black/40 border-b border-white/5 flex items-center px-4 gap-2 relative z-20">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                    <div className="ml-4 w-1/3 h-2 bg-white/5 rounded-full"></div>
                </div>
                
                {/* Main Content Area */}
                <div className="p-4 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-left relative z-20">
                    
                    {/* Graph Section */}
                    <div className="col-span-1 md:col-span-2 space-y-4 md:space-y-6">
                        
                        {/* Main Revenue Chart */}
                        <div className="h-64 rounded-lg bg-gradient-to-br from-[#1e293b]/50 to-transparent border border-white/5 p-4 md:p-6 relative overflow-hidden flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xs md:text-sm text-gray-400 font-mono uppercase tracking-wider">Crescimento de Receita</h3>
                                    <div className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2 mt-1">
                                        + 127% <span className="text-[10px] md:text-xs bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded font-medium border border-green-500/20">ANUAL</span>
                                    </div>
                                </div>
                                <div className="bg-blue-500/10 p-2 rounded-lg border border-blue-500/20">
                                    <TrendingUp className="text-blue-400" size={20} />
                                </div>
                            </div>
                            
                            {/* Animated Bars */}
                            <div className="flex items-end justify-between h-full gap-2 pt-4">
                                {[35, 45, 40, 60, 55, 75, 70, 90, 85, 100].map((h, i) => (
                                    <div key={i} className="w-full relative group cursor-pointer">
                                        <div 
                                            className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-sm animate-grow-bar hover:brightness-110 transition-all shadow-[0_0_10px_rgba(59,130,246,0.3)]" 
                                            style={{
                                                height: `${h}%`,
                                                animationDelay: `${i * 100}ms`
                                            }}
                                        ></div>
                                        {/* Tooltip */}
                                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30 pointer-events-none">
                                            R$ {h}k
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* KPI Cards */}
                        <div className="grid grid-cols-2 gap-4 md:gap-6">
                            <div className="rounded-lg bg-[#1e293b]/30 border border-white/5 p-4 relative group hover:border-orange-500/30 transition-colors">
                                <div className="text-orange-500 mb-2 p-2 bg-orange-500/10 w-fit rounded-md"><Target size={18} /></div>
                                <div className="text-xl md:text-2xl font-bold text-white">4.8x</div>
                                <div className="text-[10px] md:text-xs text-gray-400 uppercase tracking-wide">Retorno (ROI)</div>
                            </div>
                            
                            {/* Rocket / Scale Animation */}
                            <div className="rounded-lg bg-gradient-to-br from-blue-900/20 to-transparent border border-white/5 p-4 relative overflow-hidden group">
                                <div className="absolute right-2 top-2 animate-float">
                                    <Rocket size={40} className="text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                                </div>
                                <div className="relative z-10 mt-8">
                                    <div className="text-xl md:text-2xl font-bold text-white">Escala</div>
                                    <div className="text-[10px] md:text-xs text-gray-400 uppercase tracking-wide">Previsível</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Pipeline Section (Right Col) */}
                    <div className="col-span-1 bg-[#1e293b]/30 border border-white/5 rounded-lg p-5 flex flex-col h-full">
                         <h3 className="text-xs md:text-sm text-gray-400 font-mono uppercase mb-6 flex items-center gap-2">
                             <Briefcase size={14} /> Pipeline de Vendas
                         </h3>
                         <div className="space-y-6 flex-grow">
                             {[
                                 { label: 'Prospecção', val: 100, color: 'bg-white/10' },
                                 { label: 'Qualificação', val: 80, color: 'bg-orange-600/40' },
                                 { label: 'Proposta', val: 60, color: 'bg-orange-500/80' },
                                 { label: 'Fechamento', val: 40, color: 'bg-orange-500' },
                             ].map((item, i) => (
                                 <div key={i} className="space-y-2">
                                     <div className="flex justify-between text-xs text-gray-300">
                                         <span>{item.label}</span>
                                     </div>
                                     <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                                         <div 
                                            className={`h-full ${item.color} rounded-full`} 
                                            style={{
                                                width: `${item.val}%`,
                                                transition: 'width 1s ease-out'
                                            }}
                                         ></div>
                                     </div>
                                 </div>
                             ))}
                         </div>
                         
                         {/* Status Box */}
                         <div className="mt-auto pt-6 border-t border-white/10">
                             <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-[10px] font-bold border border-white/10">EI</div>
                                 <div>
                                     <div className="text-xs font-bold text-white">Relatório Mensal</div>
                                     <div className="text-[10px] text-green-400 font-medium flex items-center gap-1">
                                         <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                         Meta Atingida
                                     </div>
                                 </div>
                             </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;