import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  return (
    <section className="hero-section relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background decorative elements */}
      <div className="hero-bg-decoration"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-800 font-medium text-sm mb-6 hero-badge">
            <Sparkles className="w-4 h-4" />
            <span>Oferta Especial - Investimento Baixo</span>
          </div>

          {/* Main Heading */}
          <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Descubra Como Ganhar Dinheiro na Internet de Forma{' '}
            <span className="text-gradient">Simples e Prática</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl md:text-2xl mb-4 text-gray-700 max-w-3xl mx-auto hero-subtitle">
            17 métodos comprovados para criar sua renda extra online, mesmo que você seja iniciante e não tenha experiência
          </p>

          {/* Price */}
          <div className="mb-8">
            <div className="inline-block bg-white rounded-2xl px-8 py-4 shadow-lg border-2 border-amber-400">
              <p className="text-sm text-gray-600 mb-1">Investimento único de apenas</p>
              <p className="text-5xl font-bold text-amber-600">R$ 19,99</p>
              <p className="text-sm text-gray-600 mt-1">Acesso vitalício ao conteúdo</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="cta-button text-lg px-8 py-6 rounded-full"
              onClick={onGetStarted}
            >
              Fazer Quiz e Garantir Meu Ebook
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex flex-wrap justify-center gap-8 text-center social-proof">
            <div className="stat-item">
              <div className="text-3xl font-bold text-amber-600">17</div>
              <div className="text-sm text-gray-600">Métodos Práticos</div>
            </div>
            <div className="stat-item">
              <div className="text-3xl font-bold text-amber-600">R$ 19,99</div>
              <div className="text-sm text-gray-600">Investimento Único</div>
            </div>
            <div className="stat-item">
              <div className="text-3xl font-bold text-amber-600">∞</div>
              <div className="text-sm text-gray-600">Acesso Vitalício</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
