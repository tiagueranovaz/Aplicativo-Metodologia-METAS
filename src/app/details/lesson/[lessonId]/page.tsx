'use client';

import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { protocolLessons } from '@/lib/details-journey';
import SplashScreen from '@/components/splash-screen';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Lightbulb, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function DetailsLessonPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.lessonId as string;
  const { handleCompleteDetailsLesson, detailsProtocolProgress } = useAuth();
  const { toast } = useToast();
  
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const lesson = useMemo(() => protocolLessons.find(l => l.id === lessonId), [lessonId]);

  if (!lesson) {
    router.push('/details');
    return <SplashScreen />;
  }

  const isCompleted = detailsProtocolProgress.completedLessons.includes(lesson.id);

  const handleSubmit = async () => {
    if (lesson.quiz.questions.some((_, index) => selectedAnswers[index] === null || selectedAnswers[index] === undefined)) {
      toast({
        variant: 'destructive',
        title: 'Responda todas as perguntas',
        description: 'Você precisa escolher uma opção para cada pergunta para continuar.',
      });
      return;
    }
    
    const allCorrect = lesson.quiz.questions.every((q, i) => selectedAnswers[i] === q.correctAnswerIndex);

    setIsSubmitting(true);
    
    if (allCorrect) {
      if (!isCompleted) {
        await handleCompleteDetailsLesson(lesson.id, lesson.achievementId);
      }
      toast({
        title: 'Resposta Correta!',
        description: 'Você internalizou o detalhe. Continue assim!',
      });
      router.push('/details');
    } else {
      toast({
        variant: 'destructive',
        title: 'Resposta Incorreta',
        description: 'Leia o conteúdo novamente e tente outra vez! A percepção exige atenção.',
      });
    }
    
    setIsSubmitting(false);
  };
  
  const handleAnswerChange = (questionIndex: number, answerIndex: number) => {
      const newAnswers = [...selectedAnswers];
      newAnswers[questionIndex] = answerIndex;
      setSelectedAnswers(newAnswers);
  }

  const Icon = lesson.icon;

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-2xl space-y-6">
        <header className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/details')}
            aria-label="Voltar para o protocolo"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </Button>
          <div className="flex items-center gap-3">
             <Icon className="w-7 h-7 text-primary" />
            <h1 className="text-2xl sm:text-3xl font-bold">{lesson.title}</h1>
          </div>
        </header>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Lightbulb className="text-accent" /> Conteúdo da Lição</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base text-muted-foreground whitespace-pre-wrap">{lesson.description}</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Verificação de Percepção</CardTitle>
            <CardDescription>Responda para fixar o aprendizado.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             {lesson.quiz.questions.map((q, qIndex) => (
                <div key={qIndex}>
                    <p className="font-semibold mb-3">{q.question}</p>
                    <RadioGroup onValueChange={(value) => handleAnswerChange(qIndex, Number(value))} className="gap-4">
                        {q.options.map((option, index) => (
                            <div key={index} className="flex items-center space-x-2">
                                <RadioGroupItem value={String(index)} id={`q${qIndex}-option-${index}`} />
                                <Label htmlFor={`q${qIndex}-option-${index}`} className="text-base font-normal cursor-pointer">{option.text}</Label>
                            </div>
                        ))}
                    </RadioGroup>
                </div>
             ))}
          </CardContent>
          <CardContent>
            <Button onClick={handleSubmit} disabled={isSubmitting || isCompleted} className="w-full text-lg py-6">
              {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
              {isCompleted ? 'Lição já concluída' : 'Confirmar Respostas'}
            </Button>
          </CardContent>
        </Card>

      </div>
    </main>
  );
}
