
'use client';

import { Line, LineChart, XAxis, YAxis, CartesianGrid } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { format, subDays, eachDayOfInterval } from 'date-fns';

type MoodChartProps = {
  moods: Record<string, string>;
  isMini?: boolean;
};

const moodToValue: Record<string, number> = {
  terrible: 1,
  bad: 2,
  ok: 3,
  good: 4,
  great: 5,
};

const valueToMoodLabel: Record<number, string> = {
  1: 'Péssimo',
  2: 'Mal',
  3: 'Ok',
  4: 'Bem',
  5: 'Ótimo',
};

const chartConfig = {
  mood: {
    label: 'Humor',
    color: 'hsl(var(--accent))',
  },
} satisfies ChartConfig;

const MoodChart = ({ moods, isMini = false }: MoodChartProps) => {
  const today = new Date();
  const daysToSubtract = isMini ? 6 : 29;
  const startDate = subDays(today, daysToSubtract);
  const dateRange = eachDayOfInterval({ start: startDate, end: today });

  const chartData = dateRange.map(day => {
    const dateKey = format(day, 'yyyy-MM-dd');
    const mood = moods[dateKey];
    return {
      date: format(day, 'dd/MM'),
      mood: mood ? moodToValue[mood] : null,
    };
  });
  
  const hasData = chartData.some(d => d.mood !== null);

  if (!isMini && !hasData) {
      return (
          <div className="flex items-center justify-center h-48 text-muted-foreground">
              <p>Registre seu humor para começar a ver seu progresso aqui.</p>
          </div>
      );
  }
  
  if (isMini && !hasData) {
      return <div className="h-10 w-full" />; // Return a placeholder to maintain layout
  }

  return (
    <div className={isMini ? "h-10 w-full" : "h-[200px] w-full"}>
      <ChartContainer config={chartConfig}>
        <LineChart
          accessibilityLayer
          data={chartData}
          margin={{
            top: 5,
            right: 10,
            left: isMini ? -35 : -20,
            bottom: 0,
          }}
        >
          {!isMini && <CartesianGrid vertical={false} strokeDasharray="3 3" />}
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickCount={isMini ? 0 : 7}
            interval="preserveStartEnd"
            hide={isMini}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            domain={[0.5, 5.5]}
            ticks={[1, 2, 3, 4, 5]}
            tickFormatter={(value) => valueToMoodLabel[value]}
            hide={isMini}
          />
          {!isMini && <ChartTooltip
            cursor={true}
            content={
              <ChartTooltipContent
                formatter={(value) => {
                    if (value) {
                       return valueToMoodLabel[value as number]
                    }
                    return 'Não registrado';
                }}
                labelFormatter={(label) => `Data: ${label}`}
              />
            }
          />}
          <Line
            dataKey="mood"
            type="monotone"
            stroke="var(--color-mood)"
            strokeWidth={isMini ? 3 : 2}
            dot={false}
            connectNulls={true}
          />
        </LineChart>
      </ChartContainer>
    </div>
  );
};

export default MoodChart;
