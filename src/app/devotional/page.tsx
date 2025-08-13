

'use client';

import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import SplashScreen from '@/components/splash-screen';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, BookOpen, CheckCircle, BookHeart } from 'lucide-react';
import { WEEKLY_DEVOTIONALS } from '@/lib/devotionals';
import type { WeeklyDevotional } from '@/lib/devotionals';

export default function DevotionalHubPage() {
  const { 
    isUserDataLoading, 
    weeklyDevotionalProgress,
  } = useAuth();
  const router = useRouter();

  if (isUserDataLoading) {
    return <SplashScreen />;
  }

  const renderWeekCard = (week: WeeklyDevotional) => {
    const progress = weeklyDevotionalProgress[week.id];
    const completedDays = progress?.completedDays.length || 0;

    return (
      <Card 
        key={week.id} 
        className="transition-colors hover:bg-muted/50 cursor-pointer"
        onClick={() => router.push(`/devotional/${week.id}`)}
      >
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-primary">SEMANA {week.weekNumber}</p>
              <CardTitle>{week.title}</CardTitle>
              <CardDescription>{week.subtitle}</CardDescription>
            </div>
            {completedDays === 7 && <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />}
          </div>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-2">
            <Progress value={(completedDays / 7) * 100} className="h-2" />
            <p className="text-xs text-muted-foreground">{completedDays} de 7 dias lidos</p>
        </CardFooter>
      </Card>
    );
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-2xl space-y-6">
        <header className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push('/profile')}><ArrowLeft className="w-6 h-6 text-primary" /></Button>
          <div className="flex items-center gap-2"><BookOpen className="w-8 h-8 text-primary" /><h1 className="text-3xl font-bold">52 Semanas e Um Caminho</h1></div>
        </header>
        
        <Card className="shadow-md">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BookHeart className="text-primary"/> Suas Jornadas de Fé</CardTitle>
                <CardDescription>Continue sua jornada de fé e reflexão diária de onde parou.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
                {WEEKLY_DEVOTIONALS.map(week => renderWeekCard(week))}
            </CardContent>
        </Card>
      </div>
    </main>
  );
}
