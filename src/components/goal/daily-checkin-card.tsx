

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Calendar, Loader2 } from 'lucide-react';
import type { WeeklyBonus } from '@/lib/constants';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type DailyCheckinCardProps = {
  weeklyBonus: WeeklyBonus | null;
  onCheckIn: () => Promise<void>;
  isLoading: boolean;
  hasCheckedInToday: boolean;
  bonusPoints: number;
};

export default function DailyCheckinCard({ weeklyBonus, onCheckIn, isLoading, hasCheckedInToday, bonusPoints }: DailyCheckinCardProps) {
  const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const todayIndex = new Date().getDay();

  const completedDays = weeklyBonus?.completedDays || [];
  
  const getTooltipText = (dayIndex: number): string => {
      const dayNames = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
      if(completedDays.includes(dayIndex)) {
          return `${dayNames[dayIndex]}: Check-in feito!`;
      }
      if(dayIndex === todayIndex && !hasCheckedInToday) {
          return `${dayNames[dayIndex]}: Check-in de hoje pendente.`;
      }
      return `${dayNames[dayIndex]}: Pendente`;
  }

  return (
    <Card className="shadow-md animate-in fade-in-25 duration-300">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
            <Calendar className="w-5 h-5 text-primary" />
            Check-in Diário
        </CardTitle>
        <CardDescription>Faça o check-in todos os dias para ganhar pontos de bônus e manter a consistência!</CardDescription>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
            <div className="flex justify-around items-center mb-6">
            {weekDays.map((day, index) => {
                const isCompleted = completedDays.includes(index);
                return (
                    <Tooltip key={index} delayDuration={100}>
                        <TooltipTrigger asChild>
                            <div className="flex flex-col items-center gap-2 cursor-default">
                                <span className={cn("text-sm font-semibold", todayIndex === index ? "text-primary" : "text-muted-foreground")}>{day}</span>
                                <div className={cn("w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-300", isCompleted ? "bg-green-500" : "bg-muted")}>
                                {isCompleted && <CheckCircle2 className="w-5 h-5 text-white" />}
                                </div>
                            </div>
                        </TooltipTrigger>
                         <TooltipContent>
                           <p>{getTooltipText(index)}</p>
                        </TooltipContent>
                    </Tooltip>
                );
            })}
            </div>
        </TooltipProvider>

        <Button onClick={onCheckIn} disabled={isLoading || hasCheckedInToday} className="w-full text-lg py-6">
            {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
            {hasCheckedInToday ? 'Check-in de hoje concluído!' : `Fazer Check-in (+${bonusPoints} Pontos)`}
        </Button>

      </CardContent>
    </Card>
  );
}
