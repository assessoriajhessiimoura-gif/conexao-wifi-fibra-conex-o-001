import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Smartphone } from 'lucide-react';

const MobilePlans = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const plans = [
    {
      id: 1,
      data: '14 GB',
      price: '47',
      features: ['WhatsApp ilimitado', 'Ligações ilimitadas', 'Instagram liberado'],
      message: 'Quero mais informações sobre plano móvel 14GB',
    },
    {
      id: 2,
      data: '20 GB',
      price: '57',
      features: ['WhatsApp ilimitado', 'Ligações ilimitadas', 'Instagram liberado'],
      message: 'Quero mais informações sobre plano móvel 20GB',
    },
    {
      id: 3,
      data: '30 GB',
      price: '79',
      features: ['WhatsApp ilimitado', 'Ligações ilimitadas', 'Instagram liberado'],
      message: 'Quero mais informações sobre plano móvel 30GB',
    },
  ];

  const handleWhatsApp = (message: string) => {
    const phoneNumber = '553190733964';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % plans.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + plans.length) % plans.length);
  };

  return (
    <section id="moveis" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Planos Móveis
          </h2>
          <p className="text-xl text-blue-600 font-semibold mb-2">
            A maior cobertura 5G do Brasil
          </p>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Conecte-se onde estiver com nossos planos móveis com 5G de alta velocidade
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Carousel Container */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {plans.map((plan, index) => (
                <div key={plan.id} className="w-full flex-shrink-0 px-4">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 shadow-lg max-w-md mx-auto">
                    <div className="text-center">
                      <div className="flex justify-center mb-6">
                        <div className="bg-blue-600 p-4 rounded-full animate-bounce">
                          <Smartphone className="text-white" size={32} />
                        </div>
                      </div>
                      
                      <div className="text-4xl font-bold text-blue-600 mb-2">
                        {plan.data}
                      </div>
                      
                      <div className="text-3xl font-bold text-gray-800 mb-6">
                        R$ {plan.price}
                        <span className="text-lg text-gray-500">/mês</span>
                      </div>

                      <ul className="space-y-3 mb-6 text-left">
                        {plan.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center">
                            <div className="bg-green-500 rounded-full w-2 h-2 mr-3"></div>
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        onClick={() => handleWhatsApp(plan.message)}
                        className="w-full bg-yellow-400 text-blue-900 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-all duration-300 flex items-center justify-center gap-2 group"
                      >
                        <MessageCircle className="group-hover:animate-bounce" size={20} />
                        Mais Informações
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors duration-300"
          >
            <ChevronLeft className="text-blue-600" size={24} />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors duration-300"
          >
            <ChevronRight className="text-blue-600" size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {plans.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobilePlans;