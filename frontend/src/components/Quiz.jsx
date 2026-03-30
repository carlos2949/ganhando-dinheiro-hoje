import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { quizQuestions, quizResults, saveQuizResult } from '../mock/mockData';

const Quiz = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const handleAnswer = (value) => {
    setAnswers({
      ...answers,
      [currentQuestion]: value
    });
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResult();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResult = () => {
    // Lógica simples de pontuação baseada nas respostas
    let score = 0;
    Object.values(answers).forEach((answer) => {
      score += answer;
    });

    const avgScore = score / quizQuestions.length;
    let profileResult;

    if (avgScore <= 1) {
      profileResult = quizResults.iniciante;
    } else if (avgScore <= 2.5) {
      profileResult = quizResults.intermediario;
    } else {
      profileResult = quizResults.avancado;
    }

    setResult(profileResult);
    setShowResult(true);

    // Salva o resultado do quiz no mock
    saveQuizResult({
      answers,
      score: avgScore,
      profile: profileResult.title
    });
  };

  const isAnswered = answers[currentQuestion] !== undefined;

  if (showResult && result) {
    return (
      <section className="quiz-section py-20 bg-white" id="quiz">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-3xl mx-auto result-card">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <CheckCircle2 className="w-16 h-16 text-green-500" />
              </div>
              <CardTitle className="text-3xl mb-2">{result.title}</CardTitle>
              <CardDescription className="text-lg">{result.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-amber-50 p-6 rounded-lg">
                <h4 className="font-semibold text-lg mb-2 text-amber-900">Nossa Recomendação:</h4>
                <p className="text-gray-700">{result.recommendation}</p>
              </div>
              <Button 
                size="lg" 
                className="w-full cta-button"
                onClick={onComplete}
              >
                Garantir Meu Ebook por R$ 19,99
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <section className="quiz-section py-20 bg-gradient-to-b from-gray-50 to-white" id="quiz">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Quiz Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Descubra Seu Perfil Financeiro
            </h2>
            <p className="text-lg text-gray-600">
              Responda 10 perguntas rápidas e receba recomendações personalizadas
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">
                Pergunta {currentQuestion + 1} de {quizQuestions.length}
              </span>
              <span className="text-sm font-medium text-amber-600">
                {Math.round(progress)}% concluído
              </span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          {/* Question Card */}
          <Card className="quiz-card">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl">{question.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup 
                value={answers[currentQuestion]?.toString()} 
                onValueChange={(value) => handleAnswer(parseInt(value))}
                className="space-y-4"
              >
                {question.options.map((option, index) => (
                  <div key={index} className="quiz-option">
                    <RadioGroupItem 
                      value={index.toString()} 
                      id={`option-${index}`} 
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={`option-${index}`}
                      className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all peer-data-[state=checked]:border-amber-500 peer-data-[state=checked]:bg-amber-50 hover:border-amber-300"
                    >
                      <span className="flex-1">{option}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 gap-4">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="flex-1 sm:flex-none"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Anterior
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!isAnswered}
                  className="flex-1 sm:flex-none cta-button"
                >
                  {currentQuestion === quizQuestions.length - 1 ? 'Ver Resultado' : 'Próxima'}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Quiz;
