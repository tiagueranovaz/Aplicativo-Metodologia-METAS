'use client';

import { Button } from '@/components/ui/button';
import { CalendarPlus } from 'lucide-react';
import type { Goal } from '@/lib/constants';
import { format } from 'date-fns';

type AddToCalendarButtonProps = {
  goal: Goal;
};

export default function AddToCalendarButton({ goal }: AddToCalendarButtonProps) {
  const handleAddToCalendar = () => {
    const today = new Date();
    // Format for all-day event: YYYYMMDD
    const startDate = format(today, 'yyyyMMdd');
    const endDate = format(new Date(new Date().setDate(today.getDate() + 1)), 'yyyyMMdd');

    const calendarUrl = new URL('https://calendar.google.com/render');
    calendarUrl.searchParams.append('action', 'TEMPLATE');
    calendarUrl.searchParams.append('text', `[M.E.T.A.] Micro Meta: ${goal.microGoal}`);
    calendarUrl.searchParams.append('details', `Meta relacionada ao seu alvo estupidamente alto: "${goal.target}".\n\nDefinido via App Metodologia M.E.T.A.`);
    calendarUrl.searchParams.append('dates', `${startDate}/${endDate}`);

    window.open(calendarUrl.toString(), '_blank');
  };

  return (
    <Button
      variant="outline"
      className="w-full"
      onClick={handleAddToCalendar}
      disabled={goal.completed}
    >
      <CalendarPlus className="mr-2 h-4 w-4" />
      Adicionar ao Google Agenda
    </Button>
  );
}
