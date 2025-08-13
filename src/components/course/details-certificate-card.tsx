
'use client';

import React from 'react';
import { Target, Diamond } from 'lucide-react';
import { cn } from '@/lib/utils';

type DetailsCertificateCardProps = {
  userName: string;
  className?: string;
};

const DetailsCertificateCard = React.forwardRef<HTMLDivElement, DetailsCertificateCardProps>(
  ({ userName, className }, ref) => {
    const issueDate = new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    return (
      <div
        ref={ref}
        className={cn(
          'w-[450px] h-[300px] p-6 bg-card text-card-foreground flex flex-col justify-between font-body border-2 border-primary shadow-2xl relative overflow-hidden',
          className
        )}
      >
        <div className="absolute -top-10 -left-10 w-28 h-28 border-4 border-primary/20 rounded-full" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-primary/5 rounded-full" />
        
        <header className="flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Target className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-primary">Metodologia M.E.T.A.S</h1>
              <p className="text-xs text-muted-foreground">Um passo de cada vez.</p>
            </div>
          </div>
          <div className="text-right">
             <p className="text-xs font-semibold text-primary">CERTIFICADO DE CONCLUSÃO</p>
          </div>
        </header>

        <main className="my-auto flex flex-col items-center text-center z-10">
            <p className="text-sm text-muted-foreground">Certificamos que</p>
            <p className="text-3xl font-bold text-foreground leading-tight my-2">
              {userName}
            </p>
            <p className="text-sm max-w-xs text-muted-foreground">
                concluiu com sucesso o
            </p>
            <p className="text-base font-semibold text-primary mt-1">
              "Protocolo Detalhes Que Fazem a Diferença"
            </p>
        </main>

        <footer className="flex justify-between items-end text-xs text-muted-foreground z-10">
          <p>Emitido em: {issueDate}</p>
          <div className="flex items-center gap-1.5">
             <Diamond className="h-4 w-4" />
             <p className="font-semibold">metodologiameta.oitavavida.com.br</p>
          </div>
        </footer>
      </div>
    );
  }
);

DetailsCertificateCard.displayName = 'DetailsCertificateCard';

export default DetailsCertificateCard;
