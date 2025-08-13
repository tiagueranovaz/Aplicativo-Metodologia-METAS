
'use client';

import { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { DAILY_BREAD_VERSES } from '@/lib/pao-diario';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, CheckCircle, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import SplashScreen from '@/components/splash-screen';
import { Badge } from '@/components/ui/badge';

export default function PaoDiarioLeituraPage() {
  const params = useParams();
  const router = useRouter();
  const verseId = parseInt(params.verseId as string, 10);
  const { dailyBreadProgress, handleMarkVerseAsRead, achievements } = useAuth();
  
  const verse = useMemo(() => DAILY_BREAD_VERSES.find(v => v.id === verseId), [verseId]);
  
  if (!verse) {
    router.push('/pao-diario');
    return <SplashScreen />;
  }

  const isRead = dailyBreadProgress?.readVerses?.includes(verseId);
  const isJourneyCompleted = achievements.includes('pao_diario_completo');
  
  const handleNext = () => {
    if (verseId < 100) {
      router.push(`/pao-diario/leitura/${verseId + 1}`);
    } else {
      router.push('/pao-diario');
    }
  };

  const handlePrev = () => {
    if (verseId > 1) {
      router.push(`/pao-diario/leitura/${verseId - 1}`);
    } else {
       router.push('/pao-diario');
    }
  };
  
  const onMarkAsRead = () => {
    if (!isRead) {
        handleMarkVerseAsRead(verseId);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-2xl space-y-6">
        <header className="flex items-center gap-4">
            <Button
                variant="ghost"
                size="icon"
                onClick={() => router.push('/pao-diario')}
                aria-label="Voltar para a jornada"
            >
                <ArrowLeft className="w-6 h-6 text-primary" />
            </Button>
            <div className="flex items-center gap-2">
                <BookOpen className="w-7 h-7 text-primary" />
                <h1 className="text-2xl sm:text-3xl font-bold">Pão Diário</h1>
            </div>
             <Badge variant="outline" className="ml-auto">{verse.id} / 100</Badge>
        </header>

        <Card className="shadow-lg min-h-[400px] flex flex-col">
            <CardHeader className="text-center">
                <CardTitle className="text-3xl sm:text-4xl font-bold text-primary">{verse.ref}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
                <p className="text-xl sm:text-2xl text-center italic text-foreground leading-relaxed">
                   "{verse.text}"
                </p>
            </CardContent>
            {verse.comment && (
                 <CardFooter className="flex-col items-start gap-2 bg-muted/50 p-4 rounded-b-lg">
                    <h4 className="font-semibold text-primary">Reflexão:</h4>
                    <p className="text-base text-muted-foreground">{verse.comment}</p>
                 </CardFooter>
            )}
        </Card>
        
        <div className="space-y-4">
            <Button 
                onClick={onMarkAsRead}
                disabled={isRead}
                className="w-full text-lg py-6"
            >
                <CheckCircle className="mr-2 h-5 w-5" />
                {isRead ? 'Pão do dia recebido!' : 'Marcar como lido (+1 Ponto)'}
            </Button>

            <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" onClick={handlePrev}>
                    <ArrowLeft className="mr-2 h-4 w-4"/>
                    Anterior
                </Button>
                 <Button variant="outline" onClick={handleNext} disabled={verseId === 100 && !isJourneyCompleted}>
                    {verseId === 100 ? 'Finalizar' : 'Próximo'}
                    <ArrowRight className="ml-2 h-4 w-4"/>
                </Button>
            </div>
        </div>
      </div>
    </main>
  );
}
