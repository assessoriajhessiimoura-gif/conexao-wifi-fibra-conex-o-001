import React from 'react';
import { Wrench, Router, Calendar, Wifi } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Wrench,
      title: 'Instalação Gratuita',
      description: 'Nossa equipe técnica instala gratuitamente na sua casa',
    },
    {
      icon: Router,
      title: 'Modem Gratuito',
      description: 'Modem Wi-Fi 6 incluso sem custos adicionais',
    },
    {
      icon: Calendar,
      title: 'Primeira Mensalidade',
      description: 'Pague a primeira mensalidade após 30 dias',
    },
    {
      icon: Wifi,
      title: 'Wi-Fi 6 Incluso',
      description: 'Tecnologia mais avançada em conectividade sem fio',
    },
  ];

  return (
    <section id="beneficios" className="py-16 bg-blue-600">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Benefícios Incluídos
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Todos os planos incluem benefícios exclusivos sem custos adicionais
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-yellow-400 p-4 rounded-full animate-pulse">
                    <IconComponent className="text-blue-900" size={32} />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">
                  {benefit.title}
                </h3>
                
                <p className="text-blue-100">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;