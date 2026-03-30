import React, { useState, useRef } from 'react';
import Hero from '../components/Hero';
import Quiz from '../components/Quiz';
import Benefits from '../components/Benefits';
import LeadCapture from '../components/LeadCapture';
import { Button } from '../components/ui/button';
import { ArrowUp } from 'lucide-react';

const Home = () => {
  const [showQuiz, setShowQuiz] = useState(false);
  const [showLeadCapture, setShowLeadCapture] = useState(false);
  const quizRef = useRef(null);
  const downloadRef = useRef(null);

  const handleGetStarted = () => {
    setShowQuiz(true);
    setTimeout(() => {
      quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleQuizComplete = () => {
    setShowLeadCapture(true);
    setTimeout(() => {
      downloadRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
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

      {/* Quiz Section - Shows after clicking CTA */}
      {showQuiz && (
        <div ref={quizRef}>
          <Quiz onComplete={handleQuizComplete} />
        </div>
      )}

      {/* Lead Capture Section - Shows after quiz completion */}
      {showLeadCapture && (
        <div ref={downloadRef}>
          <LeadCapture />
        </div>
      )}

      {/* Footer */}
      <footer className="footer-section bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Sobre o Ebook</h3>
                <p className="text-gray-400">
                  Um guia completo e gratuito com 17 métodos comprovados para você começar a ganhar dinheiro na internet hoje mesmo.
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
                    <button onClick={() => downloadRef.current?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-amber-400 transition-colors">
                      Baixar Ebook
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Contato</h3>
                <p className="text-gray-400 mb-2">
                  Dúvidas ou sugestões?
                </p>
                <p className="text-gray-400">
                  contato@example.com
                </p>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
              <p>© {new Date().getFullYear()} 17 Maneiras de Ganhar Dinheiro na Internet. Todos os direitos reservados.</p>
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
