import { Target } from 'lucide-react';

export default function SplashScreen() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 font-body">
      <div className="relative flex items-center justify-center">
        <div className="absolute h-64 w-64 animate-ping-slow rounded-full border-2 border-primary/20" />
        <div className="absolute h-48 w-48 animate-ping-medium rounded-full border-2 border-primary/40" />
        <div className="absolute h-32 w-32 animate-ping-fast rounded-full border-2 border-primary/60" />

        <div className="z-10 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Target className="h-10 w-10 text-primary" />
        </div>
      </div>
      <div className="mt-8 text-center">
        <p className="text-2xl font-bold text-primary">Metodologia M.E.T.A.S</p>
        <p className="mt-1 text-muted-foreground animate-pulse">
          Sua jornada para o sucesso está carregando...
        </p>
      </div>
    </div>
  );
}
