import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { TrendingUp, Users, DollarSign, Clock, BookOpen, Zap } from 'lucide-react';
import { ebookBenefits } from '../mock/mockData';

const iconMap = {
  TrendingUp: TrendingUp,
  Users: Users,
  DollarSign: DollarSign,
  Clock: Clock,
  BookOpen: BookOpen,
  Zap: Zap
};

const Benefits = () => {
  return (
    <section className="benefits-section py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            O Que Você Vai Aprender
          </h2>
          <p className="text-lg text-gray-600">
            Um guia completo com tudo que você precisa para começar a ganhar dinheiro na internet hoje mesmo
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {ebookBenefits.map((benefit) => {
            const IconComponent = iconMap[benefit.icon];
            return (
              <Card key={benefit.id} className="benefit-card border-2 hover:border-amber-400 transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-4 benefit-icon">
                    <IconComponent className="w-6 h-6 text-amber-600" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-gray-600">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Content Preview */}
        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="content-preview-card bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl sm:text-3xl mb-2">
                17 Métodos Detalhados Dentro do Ebook
              </CardTitle>
              <CardDescription className="text-base">
                Cada método inclui passo a passo, dicas práticas e recomendações de ferramentas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="content-list">
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Redação de artigos e copywriting</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Gestão de redes sociais</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Design gráfico e criação visual</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Criação de sites e blogs</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Marketing de afiliados</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Monetização no YouTube</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Google AdSense</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>E-mail marketing</span>
                    </li>
                  </ul>
                </div>
                <div className="content-list">
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Venda de infoprodutos</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Compra e venda de domínios</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Monetização no Facebook</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Monetização no Twitter</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>E-commerce e vendas online</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>Prestação de serviços digitais</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">✓</span>
                      <span>E muito mais...</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
