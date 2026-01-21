import React from 'react';
import { Layers, PieChart, Users, Megaphone, Shield } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section id="solutions" className="py-24 bg-[#050505] relative overflow-hidden">
        {/* Value Section Top */}
      <div className="max-w-4xl mx-auto px-6 text-center mb-24 relative z-10">
        <h4 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">Proposta de Valor</h4>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Tudo o que um negócio precisa<br />para escalar de verdade.
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          A <strong>Estratégia Inovadora</strong> atua como um braço estratégico do seu negócio. Unimos visão empresarial, marketing, vendas e posicionamento em um único modelo de execução, focado em crescimento real e sustentável.
        </p>
      </div>

      {/* Solutions Grid */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-[#0f1016] border border-white/5 p-8 group hover:border-orange-500/50 transition-all duration-300 rounded-sm">
            <div className="w-12 h-12 bg-blue-900/20 text-blue-400 flex items-center justify-center mb-6 rounded-sm border border-blue-500/20 group-hover:text-orange-500 group-hover:border-orange-500/20 transition-colors">
                <PieChart />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Estratégia Comercial</h3>
            <p className="text-gray-500 text-sm">Processos de vendas validados e otimização de conversão para aumentar a receita.</p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#0f1016] border border-white/5 p-8 group hover:border-orange-500/50 transition-all duration-300 rounded-sm">
            <div className="w-12 h-12 bg-blue-900/20 text-blue-400 flex items-center justify-center mb-6 rounded-sm border border-blue-500/20 group-hover:text-orange-500 group-hover:border-orange-500/20 transition-colors">
                <Shield />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Posicionamento de Marca</h3>
            <p className="text-gray-500 text-sm">Construção de autoridade para que sua marca seja a escolha óbvia do mercado.</p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#0f1016] border border-white/5 p-8 group hover:border-orange-500/50 transition-all duration-300 rounded-sm">
             <div className="w-12 h-12 bg-blue-900/20 text-blue-400 flex items-center justify-center mb-6 rounded-sm border border-blue-500/20 group-hover:text-orange-500 group-hover:border-orange-500/20 transition-colors">
                <Layers />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Marketing Estratégico</h3>
            <p className="text-gray-500 text-sm">Campanhas focadas em performance e ROI, não apenas em métricas de vaidade.</p>
          </div>

           {/* Card 4 */}
           <div className="bg-[#0f1016] border border-white/5 p-8 group hover:border-orange-500/50 transition-all duration-300 rounded-sm md:col-span-1 lg:col-span-1">
             <div className="w-12 h-12 bg-blue-900/20 text-blue-400 flex items-center justify-center mb-6 rounded-sm border border-blue-500/20 group-hover:text-orange-500 group-hover:border-orange-500/20 transition-colors">
                <Megaphone />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Presença Digital</h3>
            <p className="text-gray-500 text-sm">Gestão de tráfego pago e conteúdo alinhados com objetivos de negócio.</p>
          </div>

           {/* Card 5 */}
           <div className="bg-[#0f1016] border border-white/5 p-8 group hover:border-orange-500/50 transition-all duration-300 rounded-sm md:col-span-2 lg:col-span-2 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>
             <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="w-12 h-12 bg-orange-500/20 text-orange-400 flex items-center justify-center rounded-sm border border-orange-500/20 shrink-0">
                    <Users />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white mb-2">Assessoria Empresarial e Escala</h3>
                    <p className="text-gray-500 text-sm max-w-lg">Acompanhamento próximo para garantir que a execução siga o planejamento, corrigindo rotas e acelerando resultados.</p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;