# PRD - Landing Page de Ebook: 17 Maneiras de Ganhar Dinheiro na Internet

## Data de Criação: 2025

## Problema Original
Criar um site para entregar o ebook "17 maneiras de ganhar dinheiro na internet" com:
- Título chamativo sobre ganhar dinheiro de forma simples
- Remover nome do autor original (Gustavo Freitas)
- Quiz com 10 perguntas sobre perfil financeiro pessoal

## User Personas
1. **Iniciante Digital**: Pessoa sem experiência em ganhar dinheiro online, busca informações básicas e métodos simples
2. **Freelancer Aspirante**: Profissional que quer diversificar renda com trabalhos online
3. **Empreendedor Digital**: Pessoa que já tem alguma experiência e busca novos métodos e estratégias

## Arquitetura
- **Frontend**: React + Shadcn UI + Tailwind CSS
- **Backend**: FastAPI + MongoDB (a ser implementado)
- **Deployment**: Preview environment Emergent

## Features Implementadas (Dezembro 2025)

### ✅ Frontend com Mock Data (Fase 1)
1. **Hero Section**
   - Título: "Descubra Como Ganhar Dinheiro na Internet de Forma Simples e Prática"
   - Badge "Ebook 100% Gratuito"
   - CTA principal: "Quero Meu Ebook Grátis"
   - Social proof: 17 métodos, 100% gratuito, 0 investimento inicial
   - Gradiente âmbar/amarelo relacionado a prosperidade

2. **Benefits Section**
   - 6 cards de benefícios com ícones (TrendingUp, Users, DollarSign, Clock, BookOpen, Zap)
   - Lista completa dos 17 métodos incluídos no ebook
   - Animações hover e micro-interações

3. **Quiz Interativo**
   - 10 perguntas sobre perfil financeiro pessoal
   - Barra de progresso visual
   - Radio buttons com feedback visual
   - Sistema de pontuação automático
   - 3 perfis de resultado: Iniciante, Intermediário, Avançado
   - Recomendações personalizadas por perfil

4. **Lead Capture**
   - Formulário com nome e email
   - Validação de campos e email
   - Feedback visual de sucesso
   - Download automático do ebook (link direto para o PDF)
   - Trust badges (entrega instantânea, gratuito, dados protegidos)

5. **Footer**
   - Informações sobre o ebook
   - Links de navegação rápida
   - Informações de contato

6. **Funcionalidades Mock**
   - Salvamento de leads no localStorage
   - Salvamento de resultados do quiz no localStorage
   - Simulação de envio de formulário
   - Toast notifications (Sonner)

### Arquivos Criados
```
/app/frontend/src/
├── pages/
│   └── Home.jsx
├── components/
│   ├── Hero.jsx
│   ├── Quiz.jsx
│   ├── Benefits.jsx
│   └── LeadCapture.jsx
├── mock/
│   └── mockData.js
├── App.js (atualizado)
└── App.css (estilos customizados)
```

## API Contracts (Para Implementação Backend)

### POST /api/leads
**Request:**
```json
{
  "name": "string",
  "email": "string",
  "quiz_profile": "iniciante|intermediario|avancado" (opcional)
}
```
**Response:**
```json
{
  "success": true,
  "message": "Lead cadastrado com sucesso",
  "download_url": "string"
}
```

### POST /api/quiz-results
**Request:**
```json
{
  "email": "string" (opcional),
  "answers": {
    "0": 0,
    "1": 2,
    ...
  },
  "score": 1.5,
  "profile": "string"
}
```
**Response:**
```json
{
  "success": true,
  "profile": "iniciante|intermediario|avancado",
  "recommendation": "string"
}
```

### GET /api/ebook/download
**Headers:** Authorization (opcional)
**Response:** PDF file ou redirect para URL pública

## Dados Mock (mockData.js)
- `quizQuestions`: Array com 10 perguntas, cada uma com 4 opções
- `ebookBenefits`: Array com 6 benefícios destacados
- `quizResults`: Objeto com 3 perfis (iniciante, intermediario, avancado)
- `saveLead()`: Salva no localStorage
- `saveQuizResult()`: Salva resultado do quiz no localStorage

## Priorização de Backlog

### P0 - Próxima Sprint
1. **Backend API Development**
   - Criar modelo Lead no MongoDB
   - Criar modelo QuizResult no MongoDB
   - Implementar endpoint POST /api/leads
   - Implementar endpoint POST /api/quiz-results
   
2. **Frontend-Backend Integration**
   - Substituir mock data por chamadas reais à API
   - Tratamento de erros de API
   - Loading states durante requisições

### P1 - Melhorias
1. **Email Integration**
   - Integrar serviço de email (SendGrid, AWS SES)
   - Template de email com link do ebook
   - Email de boas-vindas personalizado por perfil

2. **Analytics**
   - Google Analytics ou similar
   - Tracking de conversões (quiz completion, lead capture)
   - Heatmaps e session recordings

### P2 - Otimizações
1. **SEO**
   - Meta tags otimizadas
   - Open Graph tags para compartilhamento
   - Schema markup para ebook

2. **Performance**
   - Lazy loading de componentes
   - Otimização de imagens
   - Code splitting

## Design Guidelines Seguidas
- ❌ Sem gradientes escuros/vibrantes em excesso
- ✅ Gradiente suave âmbar/amarelo (relacionado a prosperidade)
- ✅ Componentes Shadcn UI (card, button, input, progress, radio-group, label)
- ✅ Animações e micro-interações em todos elementos
- ✅ Hover states e transições suaves
- ✅ Design responsivo mobile-first
- ✅ Espaçamento generoso e hierarquia visual clara
- ✅ Ícones Lucide React (sem emojis como ícones)

## Notas Técnicas
- Ebook original: "17 maneiras de ganhar dinheiro internet.pdf" por Gustavo Freitas
- Nome do autor removido conforme solicitação
- URL pública do ebook mantida para download direto
- Hot reload habilitado no frontend
- Supervisor gerenciando serviços (frontend porta 3000, backend porta 8001)