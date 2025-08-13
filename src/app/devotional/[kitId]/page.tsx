

'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { WEEKLY_DEVOTIONALS } from '@/lib/devotionals';
import DevotionalCard from '@/components/devotional/devotional-card';
import SplashScreen from '@/components/splash-screen';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChevronLeft, BookCheck } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { generateDevotionalAudio } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';


export default function DevotionalReadingPage() {
  const params = useParams();
  const router = useRouter();
  const weekId = params.kitId as string; 

  const { isUserDataLoading, weeklyDevotionalProgress, handleMarkWeeklyDayAsRead } = useAuth();
  const { toast } = useToast();
  
  const week = WEEKLY_DEVOTIONALS.find(w => w.id === weekId);
  const progress = weeklyDevotionalProgress[weekId];
  
  const [currentDay, setCurrentDay] = useState(1);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  
  useEffect(() => {
    // Navigate to first unread day on load
    if (progress) {
      const firstUnread = Array.from({ length: 7 }, (_, i) => i + 1).find(day => !progress.completedDays.includes(day));
      setCurrentDay(firstUnread || 7);
    }
  }, [progress]);
  
  const handleMarkAsRead = useCallback((day: number) => {
    if (!week) return;
    handleMarkWeeklyDayAsRead(week.id, day);
  }, [week, handleMarkWeeklyDayAsRead]);

  const resetAudio = useCallback(() => {
    setAudioUrl(null);
    setIsGeneratingAudio(false);
  }, []);

  const handleTabChange = (dayString: string) => {
    setCurrentDay(Number(dayString));
    resetAudio();
  };
  
  if (isUserDataLoading) return <SplashScreen />;

  if (!week) {
    router.push('/devotional');
    return <SplashScreen />;
  }

  const handleGenerateAudio = async () => {
    const dayContent = week.dailyContent.find(d => d.day === currentDay);
    if (!dayContent || isGeneratingAudio || audioUrl) return;

    setIsGeneratingAudio(true);
    try {
      const fullText = `
        Dia ${dayContent.day}.
        ${dayContent.title}.
        Baseado em ${dayContent.reading}.
        Reflexão: ${dayContent.reflection}.
        Oração: ${dayContent.prayer}.
        Ação: ${dayContent.challenge}.
      `;
      const result = await generateDevotionalAudio(fullText);
      setAudioUrl(result.media);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Erro ao gerar áudio',
        description: 'Não foi possível gerar o áudio no momento. Tente novamente.',
      });
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const completedDaysCount = progress?.completedDays.length || 0;
  const progressPercentage = (completedDaysCount / 7) * 100;

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-2xl space-y-6">
        <header className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/devotional')}
            aria-label="Voltar para devocionais"
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </Button>
          <div className="flex flex-col flex-grow">
            <p className="text-sm font-semibold text-primary">SEMANA {week.weekNumber}</p>
            <h1 className="text-2xl font-bold">{week.title}</h1>
          </div>
        </header>
        
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BookCheck /> Progresso da Semana</CardTitle>
            </CardHeader>
            <CardContent>
                <Progress value={progressPercentage} className="h-3" />
                <p className="text-sm text-muted-foreground text-center mt-2">{completedDaysCount} de 7 dias concluídos</p>
            </CardContent>
        </Card>

        <Tabs value={String(currentDay)} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid w-full grid-cols-7 h-auto p-1">
            {Array.from({length: 7}, (_, i) => i + 1).map(day => (
                 <TabsTrigger key={day} value={String(day)} className="flex flex-col items-center gap-1 p-2">
                    <span className="text-xs">Dia</span>
                    <span className="font-bold text-base">{day}</span>
                 </TabsTrigger>
            ))}
          </TabsList>

          {week.dailyContent.map(dayContent => {
            const isRead = progress?.completedDays.includes(dayContent.day);
            return (
                <TabsContent key={dayContent.day} value={String(dayContent.day)}>
                    <DevotionalCard
                      dayContent={dayContent}
                      isRead={isRead || false}
                      onMarkAsRead={() => handleMarkAsRead(dayContent.day)}
                      audioUrl={currentDay === dayContent.day ? audioUrl : null}
                      isGeneratingAudio={currentDay === dayContent.day ? isGeneratingAudio : false}
                      onGenerateAudio={handleGenerateAudio}
                      onResetAudio={resetAudio}
                    />
                </TabsContent>
            )
          })}
        </Tabs>
      </div>
    </main>
  );
}
