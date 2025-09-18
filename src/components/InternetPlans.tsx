import React, { useState } from 'react';
import { MessageCircle, Wifi, Zap, Router } from 'lucide-react';

const InternetPlans = () => {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  const plans = [
    {
      id: 1,
      speed: '600',
      price: '99,90',
      features: ['Wi-Fi 6', 'Fibra Óptica', 'Instalação Gratuita', 'Modem Incluso'],
      message: 'Quero contratar 600 mega',
      popular: false,
    },
    {
      id: 2,
      speed: '800',
      price: '109,90',
      features: ['Wi-Fi 6', 'Fibra Óptica', 'Instalação Gratuita', 'Modem Incluso'],
      message: 'Quero contratar 800 mega',
      popular: true,
    },
    {
      id: 3,
      speed: '800',
      price: '125,00',
      features: ['Wi-Fi 6', 'Fibra Óptica', 'Globoplay Incluso', 'Modem Incluso'],
      message: 'Quero contratar 800 mega mais globoplay',
      popular: false,
      extra: 'Globoplay',
    },
    {
      id: 4,
      speed: '1GB',
      price: '139,00',
      features: ['Wi-Fi 6', 'Fibra Óptica', 'Ultra Velocidade', 'Modem Incluso'],
      message: 'Quero contratar 1 GIGA',
      popular: false,
    },
  ];

  const handleWhatsApp = (message: string) => {
    const phoneNumber = '553190733964';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  const handlePlanClick = (planId: number) => {
    setSelectedPlan(selectedPlan === planId ? null : planId);
  };

  return (
    <section id="planos" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Planos de Internet
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Escolha o plano ideal para sua casa ou empresa. 
            Fibra óptica com Wi-Fi 6 e velocidade garantida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => handlePlanClick(plan.id)}
              className={`bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transition-all duration-300 transform hover:scale-105 border-4 ${
                selectedPlan === plan.id 
                  ? 'border-yellow-400 shadow-xl' 
                  : plan.popular 
                    ? 'border-blue-500' 
                    : 'border-transparent hover:border-blue-200'
              }`}
            >
              {plan.popular && (
                <div className="bg-blue-600 text-white text-center py-2 text-sm font-bold">
                  MAIS POPULAR
                </div>
              )}
              
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="flex justify-center mb-4">
                    <div className="bg-blue-100 p-3 rounded-full animate-pulse">
                      <Wifi className="text-blue-600" size={32} />
                    </div>
                  </div>
                  
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {plan.speed}
                    <span className="text-lg text-gray-500"> mega</span>
                  </div>
                  
                  {plan.extra && (
                    <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                      + {plan.extra}
                    </div>
                  )}
                  
                  <div className="text-3xl font-bold text-gray-800">
                    R$ {plan.price}
                    <span className="text-lg text-gray-500">/mês</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <div className="bg-green-100 rounded-full p-1 mr-3">
                        <Zap className="text-green-600" size={16} />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleWhatsApp(plan.message);
                  }}
                  className="w-full bg-yellow-400 text-blue-900 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <MessageCircle className="group-hover:animate-bounce" size={20} />
                  Contratar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InternetPlans;