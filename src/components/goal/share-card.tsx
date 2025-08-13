import React from 'react';
import { Target, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

type ShareCardProps = {
  motivation: string;
  goalTarget: string;
  appUrl?: string;
  className?: string;
};

const ShareCard = React.forwardRef<HTMLDivElement, ShareCardProps>(
  ({ motivation, goalTarget, appUrl, className }, ref) => {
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
            <h1 className="text-xl font-bold text-primary">Metodologia M.E.T.A.S</h1>
            <p className="text-sm text-muted-foreground">Um passo de cada vez.</p>
          </div>
        </header>

        <main className="my-auto flex flex-col items-center text-center">
            <Sparkles className="h-8 w-8 text-accent mb-4" />
            <p className="text-2xl italic text-foreground leading-snug">
              "{motivation}"
            </p>
        </main>

        <footer className="text-center">
            <p className="text-sm text-muted-foreground">Meu alvo estupidamente alto:</p>
            <p className="font-semibold text-primary truncate">{goalTarget}</p>
            <p className="text-xs font-semibold text-accent mt-4">#MetodologiaMETAS</p>
            {appUrl && <p className="text-xs text-muted-foreground mt-1">{appUrl.replace(/^https?:\/\//, '')}</p>}
        </footer>
      </div>
    );
  }
);

ShareCard.displayName = 'ShareCard';

export default ShareCard;
