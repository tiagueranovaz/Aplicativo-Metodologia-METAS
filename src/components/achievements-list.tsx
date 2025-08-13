

'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Lock, Share2, ChevronDown, ChevronUp } from 'lucide-react';
import type { Achievement } from '@/lib/constants';
import { cn } from '@/lib/utils';
import AchievementShareModal from './achievement-share-modal';
import { Button } from './ui/button';

type AchievementsListProps = {
  unlockedIds: string[];
  allAchievements: Achievement[];
  variant?: 'full' | 'condensed';
};

const CONDENSED_LIMIT = 4;

export default function AchievementsList({ unlockedIds, allAchievements, variant = 'full' }: AchievementsListProps) {
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  
  const isCollapsible = variant === 'full' && allAchievements.length > CONDENSED_LIMIT;

  if (!allAchievements || allAchievements.length === 0) {
    return null;
  }
  
  let achievementsToShow = variant === 'full' ? allAchievements : allAchievements.filter(ach => unlockedIds.includes(ach.id));

  if (isCollapsible && !isExpanded) {
    achievementsToShow = achievementsToShow.slice(0, CONDENSED_LIMIT);
  }
  
  if (achievementsToShow.length === 0) {
    return null;
  }

  const handleShareClick = (e: React.MouseEvent, achievement: Achievement) => {
    e.stopPropagation();
    setSelectedAchievement(achievement);
  };

  return (
    <>
      <Card className="shadow-md animate-in fade-in-25 duration-300">
        <CardHeader>
          <CardTitle className="text-xl">Suas Conquistas</CardTitle>
           {variant === 'full' && (
             <CardDescription>Continue consistente para desbloquear todas!</CardDescription>
           )}
        </CardHeader>
        <CardContent className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {achievementsToShow.map((ach) => {
            const isUnlocked = unlockedIds.includes(ach.id);
            const Icon = ach.icon;
            return (
              <div
                key={ach.id}
                className={cn(
                  "flex flex-col items-center text-center p-3 rounded-lg border-2 transition-all relative group",
                  isUnlocked ? "border-accent/80 bg-accent/5" : "border-transparent bg-muted/60"
                )}
              >
                <div
                  className={cn(
                    "relative rounded-full p-3 mb-2",
                    isUnlocked ? "bg-accent/20 text-accent" : "bg-background/50 text-muted-foreground"
                  )}
                >
                  <Icon className="h-8 w-8" />
                  {!isUnlocked && variant === 'full' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full">
                      <Lock className="h-5 w-5 text-white/70" />
                    </div>
                  )}
                </div>
                <h3 className={cn("font-semibold text-sm", isUnlocked ? 'text-primary' : 'text-muted-foreground')}>
                  {ach.name}
                </h3>
                {variant === 'full' && <p className="text-xs text-muted-foreground">{ach.description}</p>}
                {isUnlocked && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-1 right-1 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity bg-accent/20 hover:bg-accent/40"
                    onClick={(e) => handleShareClick(e, ach)}
                    aria-label={`Compartilhar conquista ${ach.name}`}
                  >
                    <Share2 className="h-4 w-4 text-accent-foreground" />
                  </Button>
                )}
              </div>
            );
          })}
        </CardContent>
         {isCollapsible && (
          <CardFooter>
            <Button
              variant="ghost"
              className="w-full text-muted-foreground"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? 'Ver menos' : 'Ver mais'}
              {isExpanded ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
            </Button>
          </CardFooter>
        )}
      </Card>
      <AchievementShareModal
        isOpen={!!selectedAchievement}
        onClose={() => setSelectedAchievement(null)}
        achievement={selectedAchievement}
      />
    </>
  );
}
