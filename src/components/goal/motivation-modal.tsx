'use client';

import { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import confetti from 'canvas-confetti';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { generateMotivationalContent } from '@/app/actions';
import { Sparkles, Share, Loader2 } from 'lucide-react';
import ShareCard from './share-card';
import { useToast } from '@/hooks/use-toast';

type MotivationModalProps = {
  isOpen: boolean;
  onClose: () => void;
  goalDescription: string;
  goalTarget: string;
  currentStreak: number;
};

export default function MotivationModal({
  isOpen,
  onClose,
  goalDescription,
  goalTarget,
  currentStreak,
}: MotivationModalProps) {
  const [motivation, setMotivation] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSharing, setIsSharing] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [appUrl, setAppUrl] = useState('');
  const shareCardRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window !== 'undefined') {
        if(navigator.share !== undefined) {
            setCanShare(true);
        }
        setAppUrl(window.location.origin);
    }

    if (isOpen) {
      setIsLoading(true);
      generateMotivationalContent({ goalDescription, goalTarget, currentStreak })
        .then((response) => {
          setMotivation(response.motivationalContent);
        })
        .catch((error) => {
          console.error(error);
          setMotivation('A persistência é o caminho do êxito. Continue assim!');
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [isOpen, goalDescription, goalTarget, currentStreak]);
  
  useEffect(() => {
    if (isOpen && !isLoading) {
      const duration = 2 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          return clearInterval(interval);
        }
        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isOpen, isLoading]);

  const handleShare = async () => {
    if (!shareCardRef.current || navigator.share === undefined) {
      toast({
        variant: 'destructive',
        title: 'Compartilhamento não suportado',
        description: 'Seu navegador não suporta esta funcionalidade.',
      });
      return;
    }
    
    setIsSharing(true);

    try {
      const canvas = await html2canvas(shareCardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
      });

      canvas.toBlob(async (blob) => {
        if (!blob) {
          throw new Error("Não foi possível gerar a imagem para compartilhamento.");
        }
        
        const file = new File([blob], 'meu-progresso-meta.png', { type: 'image/png' });
        
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'Meu Progresso na Metodologia M.E.T.A.S',
            text: `Dei mais um passo em direção ao meu alvo! Junte-se a mim nesta jornada e transforme seus objetivos em realidade. #MetodologiaMETAS`,
            url: appUrl,
          });
        } else {
           throw new Error("Não é possível compartilhar este tipo de arquivo.");
        }
      }, 'image/png', 0.95);

    } catch (error: any) {
       console.error('Error sharing', error);
       if (error.name !== 'AbortError') {
         toast({
          variant: 'destructive',
          title: 'Erro ao compartilhar',
          description: error.message || 'Não foi possível compartilhar sua conquista. Tente novamente.',
        });
       }
    } finally {
        setTimeout(() => setIsSharing(false), 500);
    }
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className="text-center">
           <div className="mx-auto bg-accent/20 text-accent rounded-full p-3 w-fit mb-4">
             <Sparkles className="h-8 w-8" />
           </div>
          <DialogTitle className="text-2xl">Você conseguiu!</DialogTitle>
           <DialogDescription>
            Mais um passo dado na direção do seu grande alvo.
          </DialogDescription>
        </DialogHeader>
        <div className="my-4 min-h-[80px] flex items-center justify-center">
          {isLoading ? (
            <div className="space-y-2 w-full">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : (
            <p className="text-center text-lg italic text-foreground">
              "{motivation}"
            </p>
          )}
        </div>
        <DialogFooter className="flex-col-reverse sm:flex-row sm:gap-2">
           <Button variant="outline" onClick={onClose} className="w-full sm:w-auto">
            Fechar
          </Button>
          {canShare && !isLoading && (
            <Button onClick={handleShare} disabled={isSharing} className="w-full sm:w-auto">
              {isSharing ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Share className="mr-2 h-4 w-4" />
              )}
              Compartilhar
            </Button>
          )}
        </DialogFooter>

        {!isLoading && (
            <div className="absolute left-[-9999px] top-[-9999px]">
                <ShareCard ref={shareCardRef} motivation={motivation} goalTarget={goalTarget} appUrl={appUrl} />
            </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
