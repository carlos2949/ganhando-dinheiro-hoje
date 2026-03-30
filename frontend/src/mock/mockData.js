// Mock data para o site do ebook

export const quizQuestions = [
  {
    id: 1,
    question: "Como você descreveria sua situação financeira atual?",
    options: [
      "Tenho dívidas e dificuldade para pagar contas",
      "Consigo pagar minhas contas, mas não sobra nada",
      "Tenho alguma reserva financeira",
      "Tenho investimentos e renda passiva"
    ]
  },
  {
    id: 2,
    question: "Você possui alguma fonte de renda extra além do seu trabalho principal?",
    options: [
      "Não, dependo apenas de uma fonte de renda",
      "Tenho freelances ocasionais",
      "Tenho uma ou duas fontes extras regulares",
      "Tenho múltiplas fontes de renda diversificadas"
    ]
  },
  {
    id: 3,
    question: "Quanto tempo por dia você poderia dedicar a um negócio online?",
    options: [
      "Menos de 1 hora",
      "1 a 2 horas",
      "3 a 4 horas",
      "Mais de 4 horas"
    ]
  },
  {
    id: 4,
    question: "Qual é seu nível de conhecimento sobre marketing digital?",
    options: [
      "Nenhum, sou totalmente iniciante",
      "Básico, sei o essencial",
      "Intermediário, já trabalhei com isso",
      "Avançado, sou profissional da área"
    ]
  },
  {
    id: 5,
    question: "Você já tentou ganhar dinheiro na internet antes?",
    options: [
      "Não, nunca tentei",
      "Sim, mas não tive sucesso",
      "Sim, tive algum retorno pequeno",
      "Sim, e consegui resultados significativos"
    ]
  },
  {
    id: 6,
    question: "Qual é seu principal objetivo financeiro?",
    options: [
      "Pagar dívidas e organizar finanças",
      "Ter uma renda extra de R$ 500-1000",
      "Substituir minha renda atual",
      "Criar riqueza e independência financeira"
    ]
  },
  {
    id: 7,
    question: "Você tem algum capital inicial para investir em um negócio online?",
    options: [
      "Não tenho nenhum valor disponível",
      "Até R$ 500",
      "Entre R$ 500 e R$ 2000",
      "Mais de R$ 2000"
    ]
  },
  {
    id: 8,
    question: "Qual área mais te interessa para ganhar dinheiro online?",
    options: [
      "Vendas e afiliados",
      "Criação de conteúdo (blogs, YouTube)",
      "Prestação de serviços digitais",
      "E-commerce e produtos próprios"
    ]
  },
  {
    id: 9,
    question: "Como você lida com aprendizado de novas habilidades?",
    options: [
      "Tenho dificuldade e desisto fácil",
      "Aprendo devagar mas vou até o fim",
      "Aprendo com facilidade quando me interesso",
      "Adoro aprender e me adapto rapidamente"
    ]
  },
  {
    id: 10,
    question: "Qual é seu maior desafio financeiro atualmente?",
    options: [
      "Falta de conhecimento sobre como começar",
      "Falta de tempo para me dedicar",
      "Falta de dinheiro para investir",
      "Falta de consistência e disciplina"
    ]
  }
];

export const ebookBenefits = [
  {
    id: 1,
    title: "17 Métodos Comprovados",
    description: "Descubra estratégias testadas e validadas para começar a ganhar dinheiro online ainda hoje",
    icon: "TrendingUp"
  },
  {
    id: 2,
    title: "Para Iniciantes",
    description: "Não precisa de experiência prévia ou conhecimento técnico avançado",
    icon: "Users"
  },
  {
    id: 3,
    title: "Baixo Investimento",
    description: "Métodos que você pode começar com pouco ou nenhum investimento inicial",
    icon: "DollarSign"
  },
  {
    id: 4,
    title: "Flexibilidade Total",
    description: "Trabalhe de onde quiser, no seu próprio horário e ritmo",
    icon: "Clock"
  },
  {
    id: 5,
    title: "Passo a Passo",
    description: "Instruções claras e objetivas para implementar cada método",
    icon: "BookOpen"
  },
  {
    id: 6,
    title: "Resultados Rápidos",
    description: "Algumas estratégias podem gerar resultados já nas primeiras semanas",
    icon: "Zap"
  }
];

export const quizResults = {
  iniciante: {
    title: "Você está no perfil INICIANTE",
    description: "Você está começando sua jornada financeira e o ebook '17 Maneiras de Ganhar Dinheiro na Internet' é perfeito para você! Você aprenderá métodos simples e práticos para começar do zero.",
    recommendation: "Recomendamos começar pelos métodos que não exigem investimento inicial, como redação de artigos, gestão de redes sociais e marketing de afiliados."
  },
  intermediario: {
    title: "Você está no perfil INTERMEDIÁRIO",
    description: "Você já tem alguma experiência e está pronto para expandir! O ebook apresentará novas oportunidades e formas de diversificar sua renda online.",
    recommendation: "Explore os métodos mais avançados do ebook, como criação de infoprodutos, e-mail marketing e monetização de conteúdo em múltiplas plataformas."
  },
  avancado: {
    title: "Você está no perfil AVANÇADO",
    description: "Você tem conhecimento e busca otimizar seus resultados! O ebook oferecerá insights para escalar seus negócios e criar múltiplas fontes de renda passiva.",
    recommendation: "Foque em métodos de alto retorno como compra e venda de sites, criação de produtos digitais próprios e construção de um negócio online escalável."
  }
};

// Simula salvamento de lead no localStorage
export const saveLead = (leadData) => {
  const leads = JSON.parse(localStorage.getItem('ebook_leads') || '[]');
  leads.push({
    ...leadData,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('ebook_leads', JSON.stringify(leads));
  return true;
};

// Simula salvamento de resultado do quiz
export const saveQuizResult = (quizData) => {
  const results = JSON.parse(localStorage.getItem('quiz_results') || '[]');
  results.push({
    ...quizData,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('quiz_results', JSON.stringify(results));
  return true;
};
