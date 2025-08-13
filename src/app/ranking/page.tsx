
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { getLeaderboard } from '@/app/user-actions';
import { getDivisionByPoints, type LeaderboardEntry, DIVISIONS } from '@/lib/constants';
import { ArrowLeft, Loader2, Trophy, Crown, Lock } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import SplashScreen from '@/components/splash-screen';


export default function RankingPage() {
  const { user, points } = useAuth();
  const router = useRouter();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      if (!user) return;
      setIsLoading(true);
      const data = await getLeaderboard(user.uid, points);
      setLeaderboard(data);
      setIsLoading(false);
    };

    fetchLeaderboard();
  }, [points, user]);

  if (isLoading) {
    return <SplashScreen />;
  }
  
  const userDivision = getDivisionByPoints(points);

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-2xl space-y-6">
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
            <Trophy className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Ranking M.E.T.A.S</h1>
          </div>
        </header>

        <Card className="shadow-lg animate-in fade-in-50 duration-500">
            <CardHeader>
                <CardTitle>Sua Trilha de Honra</CardTitle>
                <CardDescription>Continue sua jornada para desbloquear novas divisões.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex gap-4 overflow-x-auto pb-2">
                    {DIVISIONS.filter(d => d.minPoints >= 0).map((division) => {
                        const isUnlocked = points >= division.minPoints;
                        const Icon = division.icon;
                        return (
                            <div key={division.name} className={cn("flex flex-col items-center text-center p-2 rounded-lg border-2 min-w-[100px]", isUnlocked ? "border-accent/80 bg-accent/5" : "border-transparent bg-muted/60")}>
                                <div className={cn("relative rounded-full p-2 mb-1", isUnlocked ? "bg-accent/20 text-accent" : "bg-background/50 text-muted-foreground")}>
                                    <Icon className="h-7 w-7" />
                                     {!isUnlocked && (
                                        <div className="absolute -bottom-1 -right-1 flex items-center justify-center bg-card rounded-full p-0.5">
                                            <Lock className="h-3 w-3 text-muted-foreground" />
                                        </div>
                                    )}
                                </div>
                                <h3 className={cn("font-semibold text-xs", isUnlocked ? "text-primary" : "text-muted-foreground")}>{division.name}</h3>
                                <p className="text-xs text-muted-foreground">{division.minPoints} pts</p>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>

        <Card className="shadow-lg animate-in fade-in-50 duration-500">
          <CardHeader>
            <CardTitle>Ranking da {userDivision.name}</CardTitle>
            <CardDescription>Sua posição entre os guerreiros do seu nível (Top 20).</CardDescription>
          </CardHeader>
          <CardContent>
            {leaderboard.length > 0 ? (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-1/6 text-center">Posição</TableHead>
                            <TableHead className="w-3/6">Apelido</TableHead>
                            <TableHead className="w-2/6">Divisão</TableHead>
                            <TableHead className="text-right w-1/6">Pontos</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {leaderboard.map((entry, index) => {
                            const isCurrentUser = user?.uid === entry.userId;
                            const division = getDivisionByPoints(entry.points);
                            const Icon = division.icon;
                            // @ts-ignore
                            const rank = entry.rank || index + 1;
                            
                            return (
                                <TableRow key={entry.userId} className={cn(isCurrentUser && 'bg-primary/10')}>
                                    <TableCell className="text-center font-bold text-lg">
                                        {rank === 1 ? <Crown className="w-6 h-6 mx-auto text-amber-400"/> : `${rank}º`}
                                    </TableCell>
                                    <TableCell className="font-medium text-primary">{entry.nickname}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={cn("border-transparent font-semibold", division.color.replace('text-', 'bg-').replace('-500', '/10'))}>
                                            <Icon className={cn("h-3.5 w-3.5 mr-1.5", division.color)} />
                                            <span className={cn(division.color)}>{division.name}</span>
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right font-semibold text-muted-foreground">{entry.points}</TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            ) : (
                <div className="text-center py-10 text-muted-foreground">
                    <p>O ranking ainda está sendo formado. Continue pontuando para aparecer aqui!</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
