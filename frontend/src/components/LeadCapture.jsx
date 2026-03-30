import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ShoppingCart, Shield, Download, Clock, CheckCircle2 } from 'lucide-react';

const KIRVANO_CHECKOUT_URL = process.env.REACT_APP_KIRVANO_CHECKOUT_URL || 'https://pay.kirvano.com/abd53059-75bb-4919-b153-de3d022e3771';

const LeadCapture = () => {
  const handleCheckout = () => {
    // Redireciona para o checkout da Kirvano
    window.location.href = KIRVANO_CHECKOUT_URL;
  };

  return (
    <section className="lead-capture-section py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50" id="checkout">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="max-w-3xl mx-auto capture-card border-2 border-amber-400 shadow-2xl">
          <CardHeader className="text-center pb-4">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg">
                <ShoppingCart className="w-10 h-10 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl sm:text-5xl mb-4 font-bold">
              Garanta Seu Ebook Agora
            </CardTitle>
            <CardDescription className="text-xl text-gray-700">
              Acesso imediato aos 17 métodos para ganhar dinheiro na internet
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-8">
            {/* Price Box */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-4 border-amber-400 text-center">
              <p className="text-gray-600 text-lg mb-2">Investimento Único</p>
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="text-gray-400 line-through text-2xl">R$ 49,90</span>
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">-60%</span>
              </div>
              <p className="text-6xl font-bold text-amber-600 mb-2">R$ 19,99</p>
              <p className="text-gray-600 mb-4">Acesso vitalício ao conteúdo completo</p>
              
              <Button 
                size="lg" 
                className="w-full cta-button text-xl py-8 rounded-xl shadow-xl hover:shadow-2xl transition-all"
                onClick={handleCheckout}
              >
                <ShoppingCart className="w-6 h-6 mr-3" />
                Comprar Agora por R$ 19,99
              </Button>
              
              <p className="text-sm text-gray-500 mt-4">
                🔒 Pagamento 100% seguro via Kirvano
              </p>
            </div>

            {/* What You Get */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-center mb-6">O Que Você Vai Receber:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">17 Métodos Detalhados</p>
                    <p className="text-sm text-gray-600">Passo a passo completo de cada estratégia</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Acesso Imediato</p>
                    <p className="text-sm text-gray-600">Receba o ebook instantaneamente por email</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Sem Mensalidades</p>
                    <p className="text-sm text-gray-600">Pagamento único, sem cobranças recorrentes</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Para Iniciantes</p>
                    <p className="text-sm text-gray-600">Não precisa de conhecimento técnico prévio</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Guarantee */}
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center">
              <Shield className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h4 className="font-bold text-xl mb-2">Garantia de Satisfação</h4>
              <p className="text-gray-700">
                Investimento de baixo risco. Comece sua jornada para ganhar dinheiro online hoje mesmo!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
          <div className="trust-badge">
            <Download className="w-8 h-8 mx-auto mb-2 text-amber-600" />
            <div className="text-sm font-medium text-gray-700">Download Imediato</div>
          </div>
          <div className="trust-badge">
            <Shield className="w-8 h-8 mx-auto mb-2 text-amber-600" />
            <div className="text-sm font-medium text-gray-700">Pagamento Seguro</div>
          </div>
          <div className="trust-badge">
            <Clock className="w-8 h-8 mx-auto mb-2 text-amber-600" />
            <div className="text-sm font-medium text-gray-700">Acesso 24/7</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadCapture;
