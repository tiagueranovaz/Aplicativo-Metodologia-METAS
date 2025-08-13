
'use client';

import React from 'react';
import { Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Achievement } from '@/lib/constants';

type AchievementShareCardProps = {
  achievement: Achievement;
  appUrl?: string;
  className?: string;
};

const AchievementShareCard = React.forwardRef<HTMLDivElement, AchievementShareCardProps>(
  ({ achievement, appUrl, className }, ref) => {
    const Icon = achievement.icon;
    return (
      <div
        ref={ref}
        className={cn(
          'w-[400px] h-[400px] p-8 bg-card text-card-foreground flex flex-col justify-between font-body border-2 border-primary/50 shadow-2xl',
          className
        )}
      >
        <header className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Target className="h-7 w-7 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary">Metodologia M.E.T.A</h1>
            <p className="text-sm text-muted-foreground">Um passo de cada vez.</p>
          </div>
        </header>

        <main className="my-auto flex flex-col items-center text-center">
            <div className="relative rounded-full p-4 mb-2 bg-accent/20 text-accent border-4 border-accent/40">
                <Icon className="h-16 w-16" />
            </div>
            <p className="text-2xl font-bold text-foreground leading-snug">
              Conquista Desbloqueada!
            </p>
             <p className="text-lg font-semibold text-primary">{achievement.name}</p>
        </main>

        <footer className="text-center">
            <p className="text-sm text-muted-foreground">{achievement.description}</p>
            <p className="text-xs font-semibold text-accent mt-4">#MetodologiaMETA</p>
            {appUrl && <p className="text-xs text-muted-foreground mt-1">{appUrl.replace(/^https?:\/\//, '')}</p>}
        </footer>
      </div>
    );
  }
);

AchievementShareCard.displayName = 'AchievementShareCard';

export default AchievementShareCard;
