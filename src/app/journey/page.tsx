
'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { getDay } from 'date-fns';
import SplashScreen from '@/components/splash-screen';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Star, BarChart3, CalendarDays, Smile, Award, Trophy, CalendarCheck, CheckCircle2 } from 'lucide-react';
import ContributionGraph from '@/components/journey/contribution-graph';
import MoodChart from '@/components/journey/mood-chart';

const StatCard = ({ icon: Icon, title, value, description }: { icon: React.ElementType; title: string; value: string | number; description: string }) => (
    <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
);


export default function JourneyPage() {
  const { isUserDataLoading, checkIns, moods, goals, highestStreak } = useAuth();
  const router = useRouter();

  const journeyStats = useMemo(() => {
    const allCheckIns = Object.values(checkIns).flat();
    const totalCheckIns = allCheckIns.length;
    const totalGoalsCompleted = goals.filter(g => g.completed).length;

    const dayCounts = [0, 0, 0, 0, 0, 0, 0]; // Sun - Sat
    allCheckIns.forEach(ci => {
        const dayIndex = getDay(new Date(ci.date));
        dayCounts[dayIndex]++;
    });

    const mostFrequentDayIndex = dayCounts.indexOf(Math.max(...dayCounts));
    const dayNames = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
    const mostConsistentDay = totalCheckIns > 0 ? dayNames[mostFrequentDayIndex] : 'Nenhum';

    return {
        totalCheckIns,
        totalGoalsCompleted,
        mostConsistentDay
    };
  }, [checkIns, goals]);


  if (isUserDataLoading) {
    return <SplashScreen />;
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-4xl space-y-6">
        <header className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/profile')}
            aria-label="Voltar para o perfil"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </Button>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Minha Jornada</h1>
          </div>
        </header>

        <div className="space-y-6 animate-in fade-in-50 duration-500">
            
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={Award} title="Maior Sequência" value={`${highestStreak} dias`} description="Seu recorde de consistência." />
            <StatCard icon={CheckCircle2} title="Total de Check-ins" value={journeyStats.totalCheckIns} description="Cada passo que você deu." />
            <StatCard icon={Trophy} title="Metas Concluídas" value={journeyStats.totalGoalsCompleted} description="Grandes alvos alcançados." />
            <StatCard icon={CalendarCheck} title="Dia Mais Forte" value={journeyStats.mostConsistentDay} description="Seu dia de maior consistência." />
          </div>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl"><CalendarDays className="w-5 h-5 text-primary" /> Calendário de Consistência</CardTitle>
              <CardDescription>Seu progresso de check-ins no último ano.</CardDescription>
            </CardHeader>
            <CardContent>
              <ContributionGraph checkIns={checkIns} />
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl"><Smile className="w-5 h-5 text-primary" /> Termômetro de Humor</CardTitle>
              <CardDescription>A flutuação do seu humor nos últimos 30 dias.</CardDescription>
            </CardHeader>
            <CardContent>
              <MoodChart moods={moods} />
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
