'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Frown, Meh, Smile, Laugh, Sparkles } from 'lucide-react';

type MoodTrackerProps = {
  onSetMood: (mood: string) => void;
};

const moods = [
  { id: 'terrible', icon: Frown, label: 'Péssimo' },
  { id: 'bad', icon: Meh, label: 'Mal' },
  { id: 'ok', icon: Smile, label: 'Ok' },
  { id: 'good', icon: Laugh, label: 'Bem' },
  { id: 'great', icon: Sparkles, label: 'Ótimo' },
];

export default function MoodTracker({ onSetMood }: MoodTrackerProps) {
  return (
    <Card className="shadow-md animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle className="text-xl">Termômetro M.E.T.A.S</CardTitle>
        <CardDescription>Como você está se sentindo hoje?</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-around items-center">
        {moods.map((mood) => (
          <Button
            key={mood.id}
            variant="ghost"
            size="icon"
            onClick={() => onSetMood(mood.id)}
            aria-label={mood.label}
            className="h-12 w-12 rounded-full hover:bg-accent/50 transition-transform hover:scale-110"
          >
            <mood.icon className="h-8 w-8 text-muted-foreground group-hover:text-accent-foreground" />
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
