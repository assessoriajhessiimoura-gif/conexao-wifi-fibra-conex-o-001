import React from 'react';
import { Zap, Headphones, Clock, Shield } from 'lucide-react';

const WhyChoose = () => {
  const reasons = [
    {
      icon: Zap,
      title: 'Velocidade Garantida',
      description: 'Internet com velocidade real garantida, sem oscilações ou quedas de conexão.',
    },
    {
      icon: Headphones,
      title: 'Suporte 24h',
      description: 'Atendimento técnico especializado disponível 24 horas por dia, 7 dias por semana.',
    },
    {
      icon: Clock,
      title: 'Instalação Rápida',
      description: 'Instalação profissional em até 48 horas após a contratação do serviço.',
    },
    {
      icon: Shield,
      title: 'Equipamentos Inclusos',
      description: 'Modem Wi-Fi 6 de última geração incluso sem custos adicionais.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Por que escolher a WI-FI CONECTA<span className="text-yellow-500">+</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Somos referência em internet banda larga com compromisso de qualidade e satisfação do cliente
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <div
                key={index}
                className="text-center group hover:bg-blue-50 p-6 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex justify-center mb-6">
                  <div className="bg-blue-100 p-4 rounded-full group-hover:bg-blue-200 transition-colors duration-300 animate-pulse">
                    <IconComponent className="text-blue-600" size={40} />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {reason.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;