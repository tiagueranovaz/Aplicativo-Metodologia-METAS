

'use client';

import type { Goal, Achievement } from '@/lib/constants';
import { FREE_GOAL_LIMIT, getDivisionByPoints, DAILY_BONUS_POINTS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlusCircle, Target, Frown, Meh, Smile, Laugh, Sparkles, Trophy, Star, CheckCircle2, Loader2 } from 'lucide-react';
import MoodTracker from '@/components/mood-tracker';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import UserAvatar from '@/components/user-avatar';
import { getLeaderboard } from '@/app/user-actions';
import { useEffect, useState, useMemo } from 'react';
import MoodChart from '../journey/mood-chart';
import AchievementsList from '../achievements-list';
import DailyCheckinCard from '@/components/goal/daily-checkin-card';
import { cn } from '@/lib/utils';
import { isToday, parseISO } from 'date-fns';

type GoalListProps = {
  goals: Goal[];
  onSelectGoal: (id: string) => void;
  onAddNewGoal: () => void;
  todaysMood?: string;
  onSetMood: (mood: string) => void;
  points: number;
  isPremium: boolean;
  highestStreak: number;
  unlockedAchievements: string[];
  allAchievements: Achievement[];
};

const moodDisplayMap: { [key: string]: { icon: React.ElementType, text: string } } = {
  terrible: { icon: Frown, text: 'Um dia de cada vez. Força!' },
  bad: { icon: Meh, text: 'Amanhã é um novo dia.' },
  ok: { icon: Smile, text: 'Continue assim!' },
  good: { icon: Laugh, text: 'Que ótimo dia!' },
  great: { icon: Sparkles, text: 'Continue brilhando!' },
};

const goalTypeMap: { [key: string]: string } = {
    continuous: 'Hábito Contínuo',
    time: 'Meta com Prazo',
    target: 'Meta com Alvo'
};

export default function GoalList({
  goals,
  onSelectGoal,
  onAddNewGoal,
  todaysMood,
  onSetMood,
  points,
  isPremium,
  highestStreak,
  unlockedAchievements,
  allAchievements,
}: GoalListProps) {
  const router = useRouter();
  const MoodDisplay = todaysMood ? moodDisplayMap[todaysMood] : null;
  const MoodIcon = MoodDisplay ? MoodDisplay.icon : null;
  const { user, nickname, isInLeaderboard, moods, weeklyBonus, handleDailyBonusCheckIn } = useAuth();
  const [userRank, setUserRank] = useState<number | null>(null);
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  
  const division = getDivisionByPoints(points);
  const DivisionIcon = division.icon;
  
  const activeGoals = goals.filter(g => !g.completed);

  const { hasCheckedInToday, bonusPoints } = useMemo(() => {
    const today = new Date();
    const checkedIn = !!weeklyBonus && isToday(parseISO(weeklyBonus.lastCheckIn));
    const bonus = DAILY_BONUS_POINTS[Math.min(weeklyBonus?.consecutiveDays || 0, 6)];
    return { hasCheckedInToday: checkedIn, bonusPoints: bonus };
  }, [weeklyBonus]);

  const onDailyCheckin = async () => {
    setIsCheckingIn(true);
    await handleDailyBonusCheckIn();
    setIsCheckingIn(false);
  }

  useEffect(() => {
    if (isInLeaderboard && user) {
      getLeaderboard(user.uid, points).then(leaderboard => {
        const userEntry = leaderboard.find(entry => entry.userId === user.uid);
        // @ts-ignore
        if (userEntry?.rank) {
             // @ts-ignore
          setUserRank(userEntry.rank);
        } else {
          setUserRank(null);
        }
      });
    }
  }, [isInLeaderboard, user, points]);

  if (!user) return null;

  return (
    <div className="space-y-6 w-full animate-in fade-in-50 duration-500">
      <div className="grid grid-cols-[auto_1fr] gap-4 items-center">
        <button
          aria-label="Ver Perfil"
          onClick={() => router.push('/profile')}
          className="rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          <UserAvatar userId={user.uid} nickname={nickname} photoURL={user.photoURL} className="w-16 h-16" />
        </button>

        <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold">Olá, {nickname || user.displayName || 'Guerreiro(a)'}!</h1>
            <Button onClick={onAddNewGoal} size="sm">
                <PlusCircle className="mr-2 h-4 w-4" />
                Nova Meta
            </Button>
        </div>
      </div>
      
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {!todaysMood ? (
            <div className="md:col-span-2">
                <MoodTracker onSetMood={onSetMood} />
            </div>
        ) : (
          <>
            <Card className="shadow-md md:col-span-2">
                <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-md">{MoodIcon && <MoodIcon className="w-5 h-5" />} Humor de Hoje</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="font-semibold text-primary">{MoodDisplay?.text}</p>
                     <div className="h-10 w-full pt-2">
                      <MoodChart moods={moods} isMini />
                    </div>
                </CardContent>
            </Card>
          </>
        )}

        <div className="md:col-span-2">
            <DailyCheckinCard 
                weeklyBonus={weeklyBonus} 
                onCheckIn={onDailyCheckin}
                isLoading={isCheckingIn}
                hasCheckedInToday={hasCheckedInToday}
                bonusPoints={bonusPoints}
            />
        </div>
        
        {nickname && isInLeaderboard && (
            <Card className="shadow-md">
                <CardHeader className="pb-2">
                    <CardTitle className="flex items-center gap-2 text-md"><Trophy className="w-5 h-5" /> Ranking e Pontos</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-3 pt-2">
                    <DivisionIcon className={cn("h-8 w-8", division.color)} />
                    <div className="grid grid-cols-2 gap-4 flex-grow">
                        <div>
                            <p className="font-semibold text-muted-foreground text-sm">Sua Posição</p>
                            <p className="text-lg font-bold text-primary">{userRank ? `${userRank}º Lugar` : <Loader2 className="h-4 w-4 animate-spin" />}</p>
                        </div>
                         <div>
                            <p className="font-semibold text-muted-foreground text-sm">Seus Pontos</p>
                            <p className="text-lg font-bold text-primary">{points}</p>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={() => router.push('/ranking')} className="w-full" variant="outline" size="sm">
                    Ver Ranking Completo
                    </Button>
                </CardFooter>
            </Card>
        )}
      </div>

      <AchievementsList
        unlockedIds={unlockedAchievements}
        allAchievements={allAchievements}
        variant="condensed"
      />

      <Card className="shadow-md">
        <CardHeader>
          <div className="flex justify-between items-start">
             <div className="space-y-1">
                <CardTitle className="text-2xl">Painel de Metas Ativas</CardTitle>
                <CardDescription>
                  Selecione uma meta para fazer o check-in de progresso.
                </CardDescription>
             </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {activeGoals.length > 0 ? (
            activeGoals.map((goal) => (
              <Card
                key={goal.id}
                className={`hover:bg-muted/50 transition-colors cursor-pointer`}
                onClick={() => onSelectGoal(goal.id)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="flex items-center gap-2 text-primary">
                      <Target className="w-5 h-5" />
                      <span>{goal.target}</span>
                    </CardTitle>
                    <div className="flex items-center gap-2">
                        {goal.category && <Badge variant="secondary">{goal.category}</Badge>}
                    </div>
                  </div>
                  <CardDescription className="pt-2">
                    {goalTypeMap[goal.goalType]} | Micro meta: {goal.currentMicroGoal}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))
          ) : (
            <div className="text-center py-10">
              <p className="text-muted-foreground">Você ainda não tem nenhuma meta ativa.</p>
              <Button onClick={onAddNewGoal} className="mt-4">
                Criar sua primeira meta
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
