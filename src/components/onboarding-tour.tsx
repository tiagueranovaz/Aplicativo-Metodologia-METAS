'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  BrainCircuit,
  Sparkles,
  CheckCircle,
  Target,
  HeartHandshake,
} from 'lucide-react';
import React, { useState, useEffect } from 'react';

type OnboardingTourProps = {
  onComplete: () => void;
};

const tourSlides = [
  {
    icon: BrainCircuit,
    title: '🧠 Seja bem-vindo(a) à Metodologia M.E.T.A.S',
    text: 'Você está prestes a trilhar um caminho de transformação real — passo a passo, sem sobrecarga, sem pressão, apenas constância.',
    highlight: '',
  },
  {
    icon: Sparkles,
    title:
      '✨ Trace metas ridiculamente fáceis para alcançar objetivos estupidamente altos.',
    text: 'A M.E.T.A.S é uma filosofia de vida aplicada ao cotidiano. Em vez de buscar a perfeição, você avança todos os dias com pequenas ações que acumulam vitórias.',
    highlight: 'Não se trata de fazer muito. Se trata de fazer sempre.',
  },
  {
    icon: CheckCircle,
    title: '📌 Micro metas, check-ins e foco no propósito',
    text: 'Você cria micro metas fáceis (ex: “beber 1 copo de água” ou “orar 1 minuto”) e as conclui diariamente. Ao manter o foco nelas, seu grande objetivo se torna inevitável.',
    highlight: 'A constância é o combustível. A fé é o guia. A M.E.T.A.S é o caminho.',
  },
  {
    icon: Target,
    title: '🎯 Qual o seu "objetivo estupidamente alto"?',
    text: 'Esse é o sonho que parece grande demais, mas que você vai construir com micro passos. Você pode definir isso agora ou depois — mas não se esqueça: você merece chegar lá.',
    highlight: '',
  },
  {
    icon: HeartHandshake,
    title: '🔁 Você nunca estará sozinho nessa jornada.',
    text: 'Todos os dias, o app vai te lembrar que você está no caminho certo, com frases, mensagens e propulsões personalizadas.',
    highlight: 'Comece com pouco. Deus faz o resto. 🙏',
  },
];

export default function OnboardingTour({ onComplete }: OnboardingTourProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap());
    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const handleNextClick = () => {
    if (api) {
      if (current === tourSlides.length - 1) {
        onComplete();
      } else {
        api.scrollNext();
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-in fade-in-50 duration-500">
      <Carousel setApi={setApi} className="w-full">
        <CarouselContent>
          {tourSlides.map((slide, index) => {
            const Icon = slide.icon;
            return (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="shadow-lg min-h-[500px] flex flex-col justify-between border-2">
                    <CardHeader className="text-center items-center pt-8">
                      <div className="mx-auto bg-primary/10 text-primary rounded-full p-4 w-fit mb-4">
                        <Icon className="h-10 w-10" />
                      </div>
                      <CardTitle className="text-2xl font-headline leading-tight px-4">
                        {slide.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center space-y-4 px-8 flex-grow flex flex-col justify-center">
                      <p className="text-base text-muted-foreground">
                        {slide.text}
                      </p>
                      {slide.highlight && (
                        <p className="text-base font-semibold text-primary pt-2">
                          {slide.highlight}
                        </p>
                      )}
                    </CardContent>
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
            {current < tourSlides.length - 1 ? 'Próximo' : 'Estou pronto para começar'}
          </Button>
          <div className="flex justify-center gap-2 mt-2">
            {tourSlides.map((_, i) => (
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
