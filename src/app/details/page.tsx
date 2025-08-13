
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Diamond, Lock, Check, Loader2, Award, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import SplashScreen from '@/components/splash-screen';
import { useToast } from '@/hooks/use-toast';
import { protocolLessons, protocolBlocks, introductoryJourneySteps } from '@/lib/details-journey';
import { cn } from '@/lib/utils';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import { Checkbox } from '@/components/ui/checkbox';


function DetailsIntroJourney({ onComplete }: { onComplete: () => void }) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<boolean[]>(Array(introductoryJourneySteps.length).fill(false));
  const { toast } = useToast();

  useEffect(() => {
    if (!api) return;
    
    const handleSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on('select', handleSelect);
    return () => {
      api.off('select', handleSelect);
    };
  }, [api]);

  const handleCheckboxChange = (index: number) => {
    const newCompletedSteps = [...completedSteps];
    newCompletedSteps[index] = !newCompletedSteps[index];
    setCompletedSteps(newCompletedSteps);
  };
  
  const handleNextClick = () => {
    if (!api) return;
    
    if (current < introductoryJourneySteps.length - 1) {
      if(completedSteps[current]) {
        api.scrollNext();
      } else {
        toast({
            variant: "destructive",
            description: "Você precisa marcar a caixa de seleção para confirmar a leitura e avançar.",
        });
      }
    } else {
      if(completedSteps[current]) {
        toast({
          title: "Jornada Introdutória Concluída!",
          description: "Você agora faz parte do seleto grupo que aprendeu a arte de ver além. Continue com os olhos atentos.",
          duration: 7000,
        });
        onComplete();
      } else {
         toast({
            variant: "destructive",
            description: "Marque a caixa de seleção para finalizar a jornada.",
        });
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-in fade-in-50 duration-500">
        <header className="text-center mb-6">
             <div className="mx-auto bg-primary/10 text-primary rounded-full p-3 w-fit mb-4">
                <Diamond className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-bold text-primary">Detalhes Que Fazem a Diferença</h1>
            <p className="text-muted-foreground mt-1">Uma jornada para aprender a ver o que a maioria não vê.</p>
        </header>
        <Carousel setApi={setApi} className="w-full">
            <CarouselContent>
            {introductoryJourneySteps.map((slide, index) => {
                const Icon = slide.icon;
                return (
                <CarouselItem key={index}>
                    <div className="p-1">
                    <Card className="shadow-lg min-h-[450px] flex flex-col justify-between border-2">
                        <CardHeader className="text-center items-center pt-8">
                            <div className="mx-auto bg-accent/20 text-accent rounded-full p-3 w-fit mb-2">
                                <Icon className="h-8 w-8" />
                            </div>
                            <CardTitle className="text-2xl font-headline leading-tight px-4">
                                {slide.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="text-left space-y-4 px-6 flex-grow flex flex-col justify-center">
                            <div>
                                <h4 className="font-semibold text-primary">Texto:</h4>
                                <p className="text-base text-muted-foreground">{slide.text}</p>
                            </div>
                             <div>
                                <h4 className="font-semibold text-primary">Exemplo no App:</h4>
                                <p className="text-base text-muted-foreground">{slide.example}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-primary">Reflexão:</h4>
                                <p className="text-base text-muted-foreground italic">"{slide.reflection}"</p>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <div className="flex items-center space-x-2 w-full">
                                <Checkbox 
                                    id={`step-${index}`} 
                                    checked={completedSteps[index]}
                                    onCheckedChange={() => handleCheckboxChange(index)}
                                />
                                <label
                                    htmlFor={`step-${index}`}
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    Entendi o poder deste detalhe.
                                </label>
                            </div>
                        </CardFooter>
                    </Card>
                    </div>
                </CarouselItem>
                );
            })}
            </CarouselContent>
             <div className="pt-6 px-1 flex flex-col items-center gap-4">
                <Button
                    onClick={handleNextClick}
                    className="w-full max-w-sm text-lg py-6"
                    size="lg"
                >
                    {current < introductoryJourneySteps.length - 1 ? 'Próxima Etapa' : 'Concluir Jornada'}
                </Button>
                <div className="flex justify-center gap-2 mt-2">
                    {introductoryJourneySteps.map((_, i) => (
                    <div
                        key={i}
                        className={`h-2 w-2 rounded-full transition-all ${
                        current === i ? 'w-4 bg-primary' : 'bg-primary/20'
                        }`}
                    />
                    ))}
                </div>
            </div>
        </Carousel>
    </div>
  );
}


export default function DetailsPage() {
  const router = useRouter();
  const { 
    isUserDataLoading, 
    hasCompletedDetailsIntro, 
    handleCompleteDetailsIntro,
    points,
    purchasedProducts,
    handlePurchaseWithPoints,
    detailsProtocolProgress,
  } = useAuth();
  
  const [isUnlocking, setIsUnlocking] = useState(false);
  const { toast } = useToast();
  
  const hasUnlockedProtocol = purchasedProducts.includes('protocol_details');
  const canUnlock = points >= 1000;
  const isProtocolCompleted = detailsProtocolProgress.completedLessons.length === protocolLessons.length;

  useEffect(() => {
    if (hasUnlockedProtocol && isProtocolCompleted) {
      router.push('/details/certificate');
    }
  }, [hasUnlockedProtocol, isProtocolCompleted, router]);

  const handleUnlock = async () => {
    if (hasUnlockedProtocol) return;
    setIsUnlocking(true);
    const result = await handlePurchaseWithPoints('protocol_details', 1000);
    if(result.success) {
        toast({ title: "Protocolo Desbloqueado!", description: "Sua jornada nos detalhes começou." });
    } else {
        toast({ variant: 'destructive', title: "Não foi possível desbloquear", description: result.message });
    }
    setIsUnlocking(false);
  }
  
  if (isUserDataLoading) {
    return <SplashScreen />;
  }
  
  if (!hasCompletedDetailsIntro) {
      return (
        <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 font-body sm:p-6 md:p-8">
            <DetailsIntroJourney onComplete={handleCompleteDetailsIntro} />
        </main>
      );
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-2xl space-y-6">
        <header className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/')}
            aria-label="Voltar"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </Button>
          <div className="flex items-center gap-3">
            <Diamond className="w-7 h-7 text-primary" />
            <h1 className="text-3xl font-bold">Detalhes Que Fazem a Diferença</h1>
          </div>
        </header>
        
        {hasUnlockedProtocol ? (
            <Card className="shadow-lg animate-in fade-in-50 duration-500">
                <CardHeader>
                    <CardTitle className="text-2xl sm:text-3xl text-primary">Protocolo de Treinamento</CardTitle>
                    <CardDescription className="text-base">
                        Parabéns por desbloquear a jornada. Complete as lições para afiar sua percepção e ganhar recompensas.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue="Autoconhecimento" className="w-full">
                    {protocolBlocks.map((block) => (
                        <AccordionItem value={block} key={block}>
                            <AccordionTrigger>
                                <h3 className="font-semibold text-lg text-primary">{block}</h3>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-3 pl-4">
                                {protocolLessons.filter(l => l.block === block).map(lesson => {
                                    const isCompleted = detailsProtocolProgress.completedLessons.includes(lesson.id);
                                    return (
                                    <Link href={`/details/lesson/${lesson.id}`} key={lesson.id} passHref>
                                        <div
                                        className={cn(
                                            'flex items-center gap-4 rounded-lg border p-3 transition-colors hover:bg-muted/50',
                                            isCompleted && 'border-green-500/50 bg-green-500/5'
                                        )}
                                        >
                                        {isCompleted ? (
                                            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                                        ) : (
                                            <lesson.icon className="h-5 w-5 text-primary flex-shrink-0" />
                                        )}
                                        <p className="font-medium">{lesson.title}</p>
                                        </div>
                                    </Link>
                                    );
                                })}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                    </Accordion>
                </CardContent>
            </Card>
        ) : (
            <Card className="shadow-lg animate-in fade-in-50 duration-500">
                <CardHeader>
                    <CardTitle className="text-2xl sm:text-3xl text-primary">A Arte de Ver Além</CardTitle>
                    <CardDescription className="text-base">
                        Bem-vindo de volta, observador. Você completou a introdução à arte de ver os detalhes. Agora, uma jornada mais profunda o aguarda.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        O <strong>Protocolo “Detalhes Que Fazem a Diferença”</strong> é uma trilha de conhecimento prático para treinar seus olhos e sua mente a perceberem as sutilezas que moldam a realidade. Desbloqueie 12 lições sobre autoconhecimento, ambiente, relações e propósito.
                    </p>
                </CardContent>
                <CardFooter>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button className="w-full" disabled={!canUnlock || isUnlocking}>
                                {isUnlocking ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Lock className="mr-2 h-4 w-4"/>}
                                {canUnlock ? 'Desbloquear o Protocolo por 1000 Pontos' : '1000 Pontos M.E.T.A. necessários'}
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Confirmar Desbloqueio?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Você está prestes a usar 1000 Pontos M.E.T.A. para desbloquear o Protocolo "Detalhes Que Fazem a Diferença". Esta ação não pode ser desfeita.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction onClick={handleUnlock}>Sim, Desbloquear Agora</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </CardFooter>
            </Card>
        )}
      </div>
    </main>
  );
}
