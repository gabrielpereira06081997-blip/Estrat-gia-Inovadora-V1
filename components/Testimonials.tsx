import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Ricardo Mendes",
    role: "CEO, TechSolutions",
    stars: 5,
    text: "A Estratégia Inovadora mudou o jogo para nós. Saímos da estagnação para um crescimento de 30% ao mês. O método é extremamente prático.",
  },
  {
    name: "Fernanda Lima",
    role: "Fundadora, FL Marketing",
    stars: 5,
    text: "O nível de profissionalismo e clareza que eles trouxeram para o nosso comercial foi absurdo. Finalmente temos previsibilidade de caixa.",
  },
  {
    name: "Roberto Campos",
    role: "Diretor, Construtora Campos",
    stars: 4,
    text: "Vou ser sincero, o valor assustou um pouco no início. Mas o retorno sobre o investimento pagou a consultoria em menos de 3 meses. Valeu cada centavo.",
  },
  {
    name: "Juliana Alves",
    role: "Sócia, Alves & Co",
    stars: 5,
    text: "Estratégia pura. Sem hacks milagrosos, apenas processos sólidos que funcionam. Minha equipe de vendas nunca esteve tão alinhada.",
  },
  {
    name: "Carlos Eduardo",
    role: "VP de Vendas, LogiTrans",
    stars: 4,
    text: "Confesso que hesitei muito por conta do preço. Parecia acima do nosso orçamento. Decidimos arriscar e o faturamento gerado nas primeiras semanas já cobriu o investimento.",
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Touch handlers for mobile swipe
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) handleNext();
    if (isRightSwipe) handlePrev();

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section className="py-20 bg-[#020410] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
           <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
             O que dizem quem já <span className="text-orange-500">cresceu</span>
           </h2>
           <p className="text-gray-400">Resultados reais de empresas que aplicaram o método.</p>
        </div>

        <div 
            className="relative max-w-4xl mx-auto"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
        >
            {/* Arrows Desktop */}
            <button onClick={handlePrev} className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 p-2 text-gray-500 hover:text-white transition-colors z-20">
                <ChevronLeft size={32} />
            </button>
            <button onClick={handleNext} className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 p-2 text-gray-500 hover:text-white transition-colors z-20">
                <ChevronRight size={32} />
            </button>

            {/* Cards Container */}
            <div className="overflow-hidden relative min-h-[300px]">
                <div 
                    className="flex transition-transform duration-500 ease-out h-full"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {reviews.map((review, index) => (
                        <div key={index} className="w-full flex-shrink-0 px-4">
                            <div className="bg-[#0f1016] border border-white/10 p-8 md:p-10 rounded-2xl h-full flex flex-col items-center text-center relative group hover:border-orange-500/30 transition-colors">
                                <div className="absolute top-6 left-6 text-orange-500/10 group-hover:text-orange-500/20 transition-colors">
                                    <Quote size={64} fill="currentColor" />
                                </div>

                                <div className="flex gap-1 mb-6 relative z-10">
                                    {[...Array(5)].map((_, i) => (
                                        <Star 
                                            key={i} 
                                            size={20} 
                                            className={i < review.stars ? "text-yellow-400 fill-yellow-400" : "text-gray-600"} 
                                        />
                                    ))}
                                </div>
                                
                                <p className="text-lg md:text-xl text-gray-300 italic mb-8 relative z-10 leading-relaxed">
                                    "{review.text}"
                                </p>
                                
                                <div className="mt-auto">
                                    <h4 className="text-white font-bold text-lg">{review.name}</h4>
                                    <span className="text-sm text-gray-500">{review.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Dots Mobile */}
            <div className="flex justify-center gap-2 mt-8">
                {reviews.map((_, i) => (
                    <button 
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-orange-500 w-6' : 'bg-gray-700'}`}
                    />
                ))}
            </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;