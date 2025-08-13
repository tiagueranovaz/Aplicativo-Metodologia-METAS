

'use client';

import { useState, useMemo, useEffect } from 'react';
import type { Goal, CheckIn } from '@/lib/constants';
import { useAuth } from '@/contexts/auth-context';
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
import { Progress } from '@/components/ui/progress';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';
import NewMicroGoalModal from './new-micro-goal-modal';
import AddToCalendarButton from '../add-to-calendar-button';
import { Flame, Check, Home, ArrowRight, Trash2, Pencil, AlertTriangle, Coffee, CheckCircle2, Loader2, PartyPopper } from 'lucide-react';
import { isToday, parseISO, differenceInCalendarDays } from 'date-fns';

type GoalDashboardProps = {
  goal: Goal;
  checkIns: CheckIn[];
  streak: number;
  streakForMotivation: number;
  onCheckIn: () => void;
  onSetNewMicroGoal: (newGoal: string) => void;
  onBack: () => void;
  onDelete: () => void;
  onEdit: () => void;
  onCompleteGoal: (goalId: string) => void;
  todaysMood?: string;
};

export default function GoalDashboard({
  goal,
  checkIns,
  streak,
  onCheckIn,
  onSetNewMicroGoal,
  onBack,
  onDelete,
  onEdit,
  onCompleteGoal,
  todaysMood,
}: GoalDashboardProps) {
  const { coffees, handleUseCoffee, premiumStatus } = useAuth();
  const [isNewMicroGoalModalOpen, setIsNewMicroGoalModalOpen] = useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [isCompleteAlertOpen, setIsCompleteAlertOpen] = useState(false);
  const [showBrokenStreakAlert, setShowBrokenStreakAlert] = useState(false);
  const [isUsingCoffee, setIsUsingCoffee] = useState(false);

  useEffect(() => {
    if (goal.completed) {
        setShowBrokenStreakAlert(false);
        return;
    }
    if (streak === 0 && checkIns.length > 0) {
      const sortedCheckins = [...checkIns].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      const lastCheckinDate = parseISO(sortedCheckins[0].date);
      if (differenceInCalendarDays(new Date(), lastCheckinDate) > 1) {
        setShowBrokenStreakAlert(true);
      } else {
        setShowBrokenStreakAlert(false);
      }
    } else {
      setShowBrokenStreakAlert(false);
    }
  }, [streak, checkIns, goal.completed]);
  
  const lastCheckInDate =
    checkIns.length > 0 ? parseISO(checkIns[0].date) : null;
  const hasCheckedInToday = lastCheckInDate ? isToday(lastCheckInDate) : false;

  const handleDeleteConfirm = () => {
      onDelete();
      setIsDeleteAlertOpen(false);
  };

  const handleCompleteConfirm = () => {
    onCompleteGoal(goal.id);
    setIsCompleteAlertOpen(false);
  };

  const handleUseCoffeeClick = async () => {
    setIsUsingCoffee(true);
    await handleUseCoffee(goal.id);
    setIsUsingCoffee(false);
  };
  
  const progressComponent = useMemo(() => {
    if (goal.goalType === 'time') {
      const progress = Math.round(((checkIns.length || 0) / (goal.durationDays || 1)) * 100);
      return (
        <div className="space-y-2">
            <Progress value={progress} />
            <p className="text-sm font-medium text-right text-muted-foreground">
                Dia {checkIns.length || 0} de {goal.durationDays}
            </p>
        </div>
      );
    }
    if (goal.goalType === 'target') {
      const progress = Math.round(((goal.currentProgress || 0) / (goal.targetValue || 1)) * 100);
       return (
        <div className="space-y-2">
            <Progress value={progress} />
            <p className="text-sm font-medium text-right text-muted-foreground">
                {goal.currentProgress || 0} / {goal.targetValue} {goal.targetUnit}
            </p>
        </div>
      );
    }
    return (
        <div className="text-center">
            <div className="flex items-center justify-center gap-2">
            <Flame className={`w-8 h-8 ${streak > 0 ? 'text-accent' : 'text-muted'}`} />
            <p className="text-4xl font-bold">{streak}</p>
            </div>
            <p className="text-muted-foreground mt-1">
            {streak > 0 ? `Dia(s) de sequência!` : 'Comece sua jornada!'}
            </p>
        </div>
    );
  }, [goal, checkIns, streak]);

  const microGoalContent = useMemo(() => {
    return <p className="text-lg text-muted-foreground">{goal.currentMicroGoal}</p>;
  }, [goal]);

  const checkInButton = useMemo(() => {
    if (goal.completed) {
      return (
        <Button disabled className="w-full text-lg py-6 bg-secondary">
          <CheckCircle2 className="mr-2 h-5 w-5" /> Meta Concluída!
        </Button>
      );
    }

    if (hasCheckedInToday) {
       return (
         <Button disabled className="w-full text-lg py-6 bg-secondary">
          <Check className="mr-2 h-5 w-5" /> Check-in Feito!
        </Button>
       );
    }
    
    return (
      <Button
        onClick={() => onCheckIn()}
        className="w-full text-lg py-6"
      >
        Fazer Check-in (+10 Pontos)
      </Button>
    );
  }, [goal, hasCheckedInToday, onCheckIn]);


  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            aria-label="Voltar para a lista de metas"
          >
            <Home className="w-7 h-7 text-primary" />
          </Button>
          <h1 className="text-2xl font-bold text-primary">Painel da Meta</h1>
        </div>
        <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Editar meta"
              onClick={onEdit}
              disabled={goal.completed}
            >
              <Pencil className="w-5 h-5" />
            </Button>
            {goal.goalType === 'continuous' && !goal.completed && (
              <AlertDialog open={isCompleteAlertOpen} onOpenChange={setIsCompleteAlertOpen}>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="icon" aria-label="Concluir meta">
                    <CheckCircle2 className="w-5 h-5" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Concluir Meta de Hábito?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Isso marcará esta meta como concluída. Você receberá os pontos de bônus e poderá iniciar uma nova jornada. Esta ação é definitiva.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={handleCompleteConfirm}>Sim, Concluir</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
            <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
              <AlertDialogTrigger asChild>
                  <Button
                  variant="destructive"
                  size="icon"
                  aria-label="Deletar meta"
                  disabled={goal.completed && !premiumStatus.active}
                  >
                  <Trash2 className="w-5 h-5" />
                  </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                  <AlertDialogHeader>
                  <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                  <AlertDialogDescription>
                      Esta ação não pode ser desfeita. Isso irá deletar permanentemente sua meta e todo o seu progresso.
                  </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDeleteConfirm}>Continuar</AlertDialogAction>
                  </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </div>
      </header>
      
      {showBrokenStreakAlert && (
        <Alert variant="destructive" className="animate-in fade-in-50 duration-500">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Não desanime!</AlertTitle>
          <AlertDescription>
            <div className="space-y-3">
              <p>💡 Todo mundo tropeça. O importante é levantar e continuar! Hoje é um ótimo dia pra recomeçar.</p>
              {coffees.available > 0 && (
                <Button onClick={handleUseCoffeeClick} disabled={isUsingCoffee} variant="secondary" className="w-full">
                  <Coffee className="mr-2 h-4 w-4" /> Usar um café para salvar a sequência ({coffees.available})
                </Button>
              )}
            </div>
          </AlertDescription>
        </Alert>
      )}

      {goal.completed && (
        <Alert className="animate-in fade-in-50 duration-500 border-green-500/50 text-green-700 bg-green-500/10 [&>svg]:text-green-700">
          <CheckCircle2 className="h-4 w-4" />
          <AlertTitle className="font-bold">Meta Concluída!</AlertTitle>
          <AlertDescription>
            <p>Parabéns por alcançar seu objetivo! Você pode criar uma nova meta ou arquivar esta.</p>
          </AlertDescription>
        </Alert>
      )}

      <Card className="shadow-md">
        <CardHeader>
          <div className="flex justify-between items-start">
             <CardTitle className="text-xl">Seu Alvo</CardTitle>
             <div className="flex gap-2">
                {goal.category && <Badge variant="outline">{goal.category}</Badge>}
             </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-muted-foreground">{goal.target}</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-xl">Progresso</CardTitle>
            <CardDescription>Sua jornada até agora.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col justify-center gap-4">
            {progressComponent}
             <Alert className="border-accent/50 text-accent-foreground bg-accent/10 [&>svg]:text-accent mt-2 text-left">
              <PartyPopper className="h-4 w-4" />
              <AlertTitle className="text-sm">Bônus de Consistência</AlertTitle>
              <AlertDescription className="text-xs">
                Ganhe pontos extras a cada dia de check-in consecutivo na semana!
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        <Card className="shadow-md flex flex-col">
          <CardHeader>
            <CardTitle className="text-xl">
              Micro Meta Atual
            </CardTitle>
            <CardDescription>O passo de hoje para seu alvo.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            {microGoalContent}
          </CardContent>
          <CardFooter className="flex-col gap-2">
            {checkInButton}
            <div className="grid grid-cols-2 gap-2 w-full">
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => setIsNewMicroGoalModalOpen(true)}
                disabled={goal.completed}
              >
                Próximo Passo <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                   <Button
                      variant="secondary"
                      disabled={isUsingCoffee || coffees.available <= 0 || hasCheckedInToday || goal.completed}
                    >
                      <Coffee className="mr-2 h-4 w-4" /> Café ({coffees.available})
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Usar um Café Salvador?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Você está prestes a usar 1 dos seus {coffees.available} cafés. Isso irá registrar o check-in do dia de ontem para salvar sua sequência. Esta ação não pode ser desfeita.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={handleUseCoffeeClick} disabled={isUsingCoffee}>
                        {isUsingCoffee ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}
                        Sim, usar Café
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
            {premiumStatus.active && <AddToCalendarButton goal={goal} />}
          </CardFooter>
        </Card>
      </div>

      <NewMicroGoalModal
        isOpen={isNewMicroGoalModalOpen}
        onClose={() => setIsNewMicroGoalModalOpen(false)}
        onSetNewMicroGoal={onSetNewMicroGoal}
        todaysMood={todaysMood}
        goalTarget={goal.target}
        originalMicroGoal={goal.currentMicroGoal}
      />
    </div>
  );
}
