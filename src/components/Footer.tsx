import React from 'react';
import { MessageCircle, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const handleWhatsApp = () => {
    const phoneNumber = '553190733964';
    const message = encodeURIComponent('Olá gostaria de mais informações!');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <footer id="contato" className="bg-blue-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="md:col-span-2">
            <div className="text-3xl font-bold mb-4">
              WI-FI CONECTA<span className="text-yellow-400">+</span>
            </div>
            <p className="text-blue-200 mb-6 max-w-md">
              Conectando você ao futuro com internet de alta velocidade, 
              tecnologia Wi-Fi 6 e fibra óptica para toda família.
            </p>
            
            <button
              onClick={handleWhatsApp}
              className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-all duration-300 flex items-center gap-2 group"
            >
              <MessageCircle className="group-hover:animate-bounce" size={20} />
              Fale Conosco
            </button>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {[
                { name: 'Início', href: '#inicio' },
                { name: 'Planos', href: '#planos' },
                { name: 'Planos Móveis', href: '#moveis' },
                { name: 'Benefícios', href: '#beneficios' },
                { name: 'Cobertura', href: '#cobertura' },
                { name: 'Depoimentos', href: '#depoimentos' },
              ].map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => {
                      const element = document.querySelector(item.href);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-blue-200 hover:text-yellow-400 transition-colors duration-300"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="mr-3 text-yellow-400" size={20} />
                <span className="text-blue-200">(31) 9073-3964</span>
              </div>
              
              <div className="flex items-center">
                <Mail className="mr-3 text-yellow-400" size={20} />
                <span className="text-blue-200">contato@wificonectamais.com.br</span>
              </div>
              
              <div className="flex items-center">
                <MapPin className="mr-3 text-yellow-400" size={20} />
                <span className="text-blue-200">Região Metropolitana de BH</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-8 text-center">
          <p className="text-blue-200">
            © 2025 WI-FI CONECTA+. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;