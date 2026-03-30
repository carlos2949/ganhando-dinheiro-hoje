import React from 'react';
import { Card, CardContent } from './ui/card';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Maria Silva",
    role: "Freelancer Digital",
    text: "Comprei o ebook e em 2 semanas já estava ganhando minha primeira renda extra com redação de artigos. Valeu cada centavo!",
    rating: 5
  },
  {
    id: 2,
    name: "João Santos",
    role: "Afiliado Iniciante",
    text: "Os métodos são muito práticos e diretos. Comecei com marketing de afiliados e já estou vendo resultados. Recomendo!",
    rating: 5
  },
  {
    id: 3,
    name: "Ana Costa",
    role: "Gestora de Redes Sociais",
    text: "Melhor investimento de R$ 19,99 que já fiz! Aprendi várias formas de monetizar que nem sabia que existiam.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Veja O Que Dizem Nossos Clientes
          </h2>
          <p className="text-lg text-gray-600">
            Pessoas que investiram R$ 19,99 e transformaram suas vidas financeiras
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="testimonial-card hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-amber-400 mb-3" />
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-center">
          <div className="stat-box">
            <div className="text-4xl font-bold text-amber-600 mb-2">500+</div>
            <div className="text-sm text-gray-600">Ebooks Vendidos</div>
          </div>
          <div className="stat-box">
            <div className="text-4xl font-bold text-amber-600 mb-2">4.9/5</div>
            <div className="text-sm text-gray-600">Avaliação Média</div>
          </div>
          <div className="stat-box">
            <div className="text-4xl font-bold text-amber-600 mb-2">17</div>
            <div className="text-sm text-gray-600">Métodos Únicos</div>
          </div>
          <div className="stat-box">
            <div className="text-4xl font-bold text-amber-600 mb-2">∞</div>
            <div className="text-sm text-gray-600">Acesso Vitalício</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
