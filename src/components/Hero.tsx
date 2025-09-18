import React from 'react';
import { MessageCircle } from 'lucide-react';

const Hero = () => {
  const handleWhatsApp = () => {
    const phoneNumber = '553190733964';
    const message = encodeURIComponent('Olá gostaria de mais informações!');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <section id="inicio" className="bg-gradient-to-br from-blue-600 to-blue-700 text-white pt-20">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in">
            Internet de Alta Velocidade
            <span className="block text-yellow-400">Para Toda Família</span>
          </h1>
          
          <p className="text-xl lg:text-2xl mb-8 text-blue-100 font-light">
            Conecte-se com a melhor internet banda larga da região. 
            Fibra óptica, Wi-Fi 6 e velocidade garantida para você não ficar sem conexão.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleWhatsApp}
              className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg text-lg font-bold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3 group"
            >
              <MessageCircle className="group-hover:animate-bounce" size={24} />
              Contratar Agora
            </button>
            
            <button
              onClick={() => document.querySelector('#planos')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Ver Planos
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-yellow-400 mb-2">1GB</div>
              <div className="text-blue-100">Velocidade até</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-l000MB p-6">
              <div className="text-3xl font-bold text-yellow-400 mb-2">Wi-Fi 6</div>
              <div className="text-blue-100">Tecnologia inclusa</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl font-bold text-yellow-400 mb-2">100%</div>
              <div className="text-blue-100">Fibra óptica</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
