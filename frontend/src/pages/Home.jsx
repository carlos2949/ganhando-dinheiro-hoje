import React, { useState, useRef } from 'react';
import Hero from '../components/Hero';
import Quiz from '../components/Quiz';
import Benefits from '../components/Benefits';
import Testimonials from '../components/Testimonials';
import LeadCapture from '../components/LeadCapture';
import { Button } from '../components/ui/button';
import { ArrowUp } from 'lucide-react';

const KIRVANO_CHECKOUT_URL = process.env.REACT_APP_KIRVANO_CHECKOUT_URL || 'https://pay.kirvano.com/abd53059-75bb-4919-b153-de3d022e3771';

const Home = () => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const quizRef = useRef(null);
  const checkoutRef = useRef(null);

  const handleGetStarted = () => {
    setShowQuiz(true);
    setTimeout(() => {
      quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleQuizComplete = () => {
    setShowCheckout(true);
    setTimeout(() => {
      checkoutRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleDirectCheckout = () => {
    window.location.href = KIRVANO_CHECKOUT_URL;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <Hero onGetStarted={handleGetStarted} />

      {/* Benefits Section - Always visible */}
      <Benefits />

      {/* Testimonials Section - Always visible */}
      <Testimonials />

      {/* Quiz Section - Shows after clicking CTA */}
      {showQuiz && (
        <div ref={quizRef}>
          <Quiz onComplete={handleQuizComplete} />
        </div>
      )}

      {/* Checkout Section - Shows after quiz completion */}
      {showCheckout && (
        <div ref={checkoutRef}>
          <LeadCapture />
        </div>
      )}

      {/* Final CTA Before Footer */}
      <section className="final-cta-section py-20 bg-gradient-to-br from-amber-500 to-orange-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            Pronto Para Mudar Sua Vida Financeira?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Não perca mais tempo. Comece hoje mesmo a construir sua renda extra online por apenas R$ 19,99
          </p>
          <Button 
            size="lg" 
            className="bg-white text-amber-600 hover:bg-gray-100 text-xl px-12 py-8 rounded-full shadow-2xl"
            onClick={handleDirectCheckout}
          >
            Garantir Meu Ebook Agora
          </Button>
          <p className="mt-6 text-sm opacity-75">🔒 Pagamento 100% seguro via Kirvano</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Sobre o Ebook</h3>
                <p className="text-gray-400">
                  Um guia completo com 17 métodos comprovados para você começar a ganhar dinheiro na internet. Investimento único de R$ 19,99 com acesso vitalício.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Links Rápidos</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-amber-400 transition-colors">
                      Início
                    </button>
                  </li>
                  <li>
                    <button onClick={handleGetStarted} className="hover:text-amber-400 transition-colors">
                      Fazer Quiz
                    </button>
                  </li>
                  <li>
                    <button onClick={handleDirectCheckout} className="hover:text-amber-400 transition-colors">
                      Comprar Ebook
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Suporte</h3>
                <p className="text-gray-400 mb-2">
                  Dúvidas sobre o produto ou pagamento?
                </p>
                <p className="text-gray-400">
                  contato@example.com
                </p>
                <p className="text-gray-400 mt-4 text-sm">
                  Pagamentos processados via Kirvano
                </p>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
              <p>© {new Date().getFullYear()} 17 Maneiras de Ganhar Dinheiro na Internet. Todos os direitos reservados.</p>
              <p className="mt-2 text-sm">Este produto é vendido por meio da plataforma Kirvano</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showQuiz && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 rounded-full w-12 h-12 shadow-lg cta-button z-50"
          size="icon"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
};

export default Home;
