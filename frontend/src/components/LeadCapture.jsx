import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Download, Mail, CheckCircle2, Loader2 } from 'lucide-react';
import { saveLead } from '../mock/mockData';
import { useToast } from '../hooks/use-toast';

const LeadCapture = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !name) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha seu nome e email.",
        variant: "destructive"
      });
      return;
    }

    // Validação básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({
        title: "Email inválido",
        description: "Por favor, insira um email válido.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    // Simula uma chamada de API
    setTimeout(() => {
      saveLead({ name, email });
      setIsLoading(false);
      setIsSuccess(true);
      
      toast({
        title: "Sucesso! 🎉",
        description: "Ebook enviado para seu email!"
      });

      // Simula download do ebook
      setTimeout(() => {
        window.open('https://customer-assets.emergentagent.com/job_39cc6da1-3f0b-4aab-9aab-7666bc607afd/artifacts/dh85z1lx_17%20maneiras%20de%20ganhar%20dinheiro%20internet.pdf', '_blank');
      }, 500);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <section className="lead-capture-section py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50" id="download">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-2xl mx-auto success-card border-2 border-green-200">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <CheckCircle2 className="w-20 h-20 text-green-500 animate-bounce" />
              </div>
              <CardTitle className="text-3xl mb-2">Ebook Enviado com Sucesso!</CardTitle>
              <CardDescription className="text-lg">
                Verifique seu email para acessar o ebook completo com as 17 maneiras de ganhar dinheiro na internet
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-gray-600">
                O download deve iniciar automaticamente. Se não começar, clique no botão abaixo:
              </p>
              <Button 
                size="lg" 
                className="cta-button"
                onClick={() => window.open('https://customer-assets.emergentagent.com/job_39cc6da1-3f0b-4aab-9aab-7666bc607afd/artifacts/dh85z1lx_17%20maneiras%20de%20ganhar%20dinheiro%20internet.pdf', '_blank')}
              >
                <Download className="w-5 h-5 mr-2" />
                Baixar Ebook Novamente
              </Button>
              <div className="pt-6 border-t">
                <p className="text-sm text-gray-500">
                  Não recebeu o email? Verifique sua caixa de spam ou entre em contato conosco.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="lead-capture-section py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50" id="download">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="max-w-2xl mx-auto capture-card border-2 border-amber-300">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-amber-500 flex items-center justify-center">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl sm:text-4xl mb-2">
              Baixe Seu Ebook Grátis Agora
            </CardTitle>
            <CardDescription className="text-lg">
              Insira seus dados abaixo e receba instantaneamente o guia completo no seu email
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base">Nome Completo</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Digite seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 text-base"
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-base">Seu Melhor Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seuemail@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 text-base"
                  disabled={isLoading}
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full cta-button text-lg py-6"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5 mr-2" />
                    Baixar Ebook Gratuito
                  </>
                )}
              </Button>

              <p className="text-sm text-center text-gray-500">
                🔒 Seus dados estão seguros. Não enviamos spam.
              </p>
            </form>
          </CardContent>
        </Card>

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
          <div className="trust-badge">
            <div className="text-2xl mb-1">📧</div>
            <div className="text-sm text-gray-600">Entrega Instantânea</div>
          </div>
          <div className="trust-badge">
            <div className="text-2xl mb-1">🎁</div>
            <div className="text-sm text-gray-600">100% Gratuito</div>
          </div>
          <div className="trust-badge">
            <div className="text-2xl mb-1">🔒</div>
            <div className="text-sm text-gray-600">Dados Protegidos</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadCapture;
