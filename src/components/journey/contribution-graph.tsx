'use client';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { eachDayOfInterval, format, startOfDay, addDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { CheckIn } from '@/lib/constants';
import { Coffee } from 'lucide-react';

type ContributionGraphProps = {
  checkIns: Record<string, CheckIn[]>;
  className?: string;
};

type DayData = {
  count: number;
  type: 'regular' | 'coffee';
}

const ContributionGraph = ({ checkIns, className }: ContributionGraphProps) => {
  const today = startOfDay(new Date());
  // Go back a year from today
  const startDate = addDays(today, -365);
  
  const allDates = eachDayOfInterval({ start: startDate, end: today });

  const checkInsByDate = Object.values(checkIns)
    .flat()
    .reduce((acc, checkIn) => {
      const dateKey = format(startOfDay(new Date(checkIn.date)), 'yyyy-MM-dd');
      acc[dateKey] = {
        count: (acc[dateKey]?.count || 0) + 1,
        type: checkIn.type === 'coffee' ? 'coffee' : (acc[dateKey]?.type || 'regular'),
      };
      return acc;
    }, {} as Record<string, DayData>);

  const getIntensityClass = (count: number) => {
    if (count === 0) return 'bg-muted/40';
    if (count >= 3) return 'bg-primary/90';
    if (count >= 2) return 'bg-primary/60';
    if (count >= 1) return 'bg-primary/30';
    return 'bg-muted/40';
  };
  
  // Create placeholders for the start of the grid
  const firstDayOfWeek = startDate.getDay(); // 0 = Sunday, 1 = Monday...
  const placeholders = Array.from({ length: firstDayOfWeek }, (_, i) => <div key={`placeholder-${i}`} />);

  return (
    <TooltipProvider>
      <div className={cn('overflow-x-auto pb-2', className)}>
        <div className="grid grid-flow-col grid-rows-7 gap-1 auto-cols-[14px]">
            {placeholders}
            {allDates.map((date, index) => {
                const dateKey = format(date, 'yyyy-MM-dd');
                const dayData = checkInsByDate[dateKey];
                const count = dayData?.count || 0;
                const type = dayData?.type || 'regular';
                const intensityClass = getIntensityClass(count);

                return (
                    <Tooltip key={index} delayDuration={100}>
                    <TooltipTrigger asChild>
                        <div className={cn('h-3.5 w-3.5 rounded-sm relative flex items-center justify-center', intensityClass)}>
                          {type === 'coffee' && count > 0 && <Coffee className="h-2.5 w-2.5 text-white/80" />}
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p className="font-semibold">
                          {count > 0 
                            ? `${count} check-in${count !== 1 ? 's' : ''}${type === 'coffee' ? ' (salvo com café)' : ''}`
                            : 'Nenhum check-in'
                          }
                        </p>
                        <p className="text-muted-foreground">
                          em {format(date, "d 'de' MMMM 'de' yyyy", { locale: ptBR })}
                        </p>
                    </TooltipContent>
                    </Tooltip>
                );
            })}
        </div>
      </div>
    </TooltipProvider>
  );
};

export default ContributionGraph;
