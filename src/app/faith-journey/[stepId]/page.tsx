'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { faithCourseData } from '@/lib/faith-course';
import SplashScreen from '@/components/splash-screen';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Lightbulb, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function FaithCourseStepPage() {
  const params = useParams();
  const router = useRouter();
  const stepId = params.stepId as string;
  const { handleCompleteFaithCourseStep, faithCourseProgress } = useAuth();
  const { toast } = useToast();
  
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const step = faithCourseData.flatMap(m => m.steps).find(s => s.id === stepId);

  if (!step) {
    router.push('/faith-journey');
    return <SplashScreen />;
  }

  const isCompleted = faithCourseProgress.completedSteps.includes(step.id);

  const handleSubmit = async () => {
    if (selectedAnswer === null) {
      toast({
        variant: 'destructive',
        title: 'Selecione uma resposta',
        description: 'Você precisa escolher uma opção para continuar.',
      });
      return;
    }

    setIsSubmitting(true);
    
    if (selectedAnswer === step.quiz.correctAnswerIndex) {
      if (!isCompleted) {
        await handleCompleteFaithCourseStep(step.id);
      }
      toast({
        title: 'Resposta Correta!',
        description: step.quiz.feedback,
      });
      router.push('/faith-journey');
    } else {
      toast({
        variant: 'destructive',
        title: 'Resposta Incorreta',
        description: 'Leia o conteúdo novamente e tente outra vez!',
      });
    }
    
    setIsSubmitting(false);
  };

  const Icon = step.icon;

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-2xl space-y-6">
        <header className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/faith-journey')}
            aria-label="Voltar para a jornada"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </Button>
          <div className="flex items-center gap-3">
             <Icon className="w-7 h-7 text-primary" />
            <h1 className="text-2xl sm:text-3xl font-bold">{step.title}</h1>
          </div>
        </header>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Lightbulb className="text-accent" /> Conteúdo da Etapa</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base text-muted-foreground whitespace-pre-wrap">{step.content}</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Verificação de Aprendizado</CardTitle>
            <CardDescription>{step.quiz.question}</CardDescription>
          </CardHeader>
          <CardContent>
             <RadioGroup onValueChange={(value) => setSelectedAnswer(Number(value))} className="gap-4">
                {step.quiz.options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                        <RadioGroupItem value={String(index)} id={`option-${index}`} />
                        <Label htmlFor={`option-${index}`} className="text-base font-normal cursor-pointer">{option.text}</Label>
                    </div>
                ))}
             </RadioGroup>
          </CardContent>
          <CardContent>
            <Button onClick={handleSubmit} disabled={isSubmitting || isCompleted} className="w-full text-lg py-6">
              {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
              {isCompleted ? 'Etapa já concluída' : 'Confirmar Resposta'}
            </Button>
          </CardContent>
        </Card>

      </div>
    </main>
  );
}
