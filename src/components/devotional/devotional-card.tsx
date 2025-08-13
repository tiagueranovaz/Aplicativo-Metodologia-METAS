'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { WeeklyDevotionalDay } from '@/lib/devotionals';
import { CheckCircle, Loader2, Volume2, X } from 'lucide-react';
import React from 'react';

type DevotionalCardProps = {
  dayContent: WeeklyDevotionalDay;
  isRead: boolean;
  onMarkAsRead: () => void;
  audioUrl: string | null;
  isGeneratingAudio: boolean;
  onGenerateAudio: () => void;
  onResetAudio: () => void;
};

export default function DevotionalCard({ 
  dayContent, 
  isRead, 
  onMarkAsRead,
  audioUrl,
  isGeneratingAudio,
  onGenerateAudio,
  onResetAudio,
}: DevotionalCardProps) {
  return (
    <Card className="shadow-lg w-full">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">{dayContent.title}</CardTitle>
        <CardDescription className="text-base italic">
          Leitura: {dayContent.reading}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 px-6 text-base">
        <div className="space-y-2">
          <h3 className="font-semibold text-primary">🧠 Reflexão</h3>
          <p className="text-muted-foreground whitespace-pre-wrap">{dayContent.reflection}</p>
        </div>

        <Separator />

        <div className="space-y-2">
          <h3 className="font-semibold text-primary">🙏 Oração Sugerida</h3>
          <p className="text-muted-foreground italic">"{dayContent.prayer}"</p>
        </div>
        
        <Separator />

        <div className="space-y-2">
          <h3 className="font-semibold text-primary">📝 Ação / Desafio do Dia</h3>
          <p className="text-muted-foreground">{dayContent.challenge}</p>
        </div>

        <Separator />

        <div className="flex flex-col gap-4 pt-4">
            <div className="flex flex-col gap-2">
              {!audioUrl ? (
                <Button onClick={onGenerateAudio} disabled={isGeneratingAudio} variant="secondary">
                  {isGeneratingAudio ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Volume2 className="mr-2 h-5 w-5" />}
                  {isGeneratingAudio ? 'Gerando Áudio...' : 'Ouvir Leitura do Dia'}
                </Button>
              ) : (
                <div className="space-y-2">
                  <audio controls autoPlay src={audioUrl} className="w-full h-10" key={audioUrl}>
                      Seu navegador não suporta o elemento de áudio.
                  </audio>
                  <Button onClick={onResetAudio} variant="outline" className="w-full">
                      <X className="mr-2 h-4 w-4" /> Fechar Áudio
                  </Button>
                </div>
              )}
            </div>

            <Button onClick={onMarkAsRead} disabled={isRead} className="w-full text-lg py-6">
                <CheckCircle className="mr-2 h-5 w-5" />
                {isRead ? 'Leitura Concluída' : 'Marcar como Lido'}
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}

    