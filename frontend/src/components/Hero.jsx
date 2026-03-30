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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-800 font-medium text-sm mb-6 hero-badge">
            <Sparkles className="w-4 h-4" />
            <span>Ebook 100% Gratuito</span>
          </div>

          {/* Main Heading */}
          <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Descubra Como Ganhar Dinheiro na Internet de Forma{' '}
            <span className="text-gradient">Simples e Prática</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl md:text-2xl mb-8 text-gray-700 max-w-3xl mx-auto hero-subtitle">
            17 métodos comprovados para criar sua renda extra online, mesmo que você seja iniciante e não tenha experiência
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="cta-button text-lg px-8 py-6 rounded-full"
              onClick={onGetStarted}
            >
              Quero Meu Ebook Grátis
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
              <div className="text-3xl font-bold text-amber-600">100%</div>
              <div className="text-sm text-gray-600">Gratuito</div>
            </div>
            <div className="stat-item">
              <div className="text-3xl font-bold text-amber-600">0</div>
              <div className="text-sm text-gray-600">Investimento Inicial</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
