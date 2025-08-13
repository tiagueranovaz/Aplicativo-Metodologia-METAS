
'use client';

import { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Share, Loader2 } from 'lucide-react';
import AchievementShareCard from './achievement-share-card';
import type { Achievement } from '@/lib/constants';
import { useToast } from '@/hooks/use-toast';

type AchievementShareModalProps = {
  isOpen: boolean;
  onClose: () => void;
  achievement: Achievement | null;
};

export default function AchievementShareModal({
  isOpen,
  onClose,
  achievement,
}: AchievementShareModalProps) {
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
  }, []);

  const handleShare = async () => {
    if (!shareCardRef.current || navigator.share === undefined || !achievement) {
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
        
        const file = new File([blob], 'minha-conquista-meta.png', { type: 'image/png' });
        
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: `Conquista Desbloqueada: ${achievement.name}`,
            text: `Eu desbloqueei a conquista "${achievement.name}" no app Metodologia M.E.T.A! Venha construir hábitos também. #MetodologiaMETA`,
            url: appUrl,
          });
        } else {
           throw new Error("Não é possível compartilhar este tipo de arquivo.");
        }
      }, 'image/png', 0.95);

    } catch (error: any) {
       console.error('Error sharing', error);
       if (error.name !== 'AbortError') { // Don't show toast if user cancels share
         toast({
          variant: 'destructive',
          title: 'Erro ao compartilhar',
          description: error.message || 'Não foi possível compartilhar sua conquista. Tente novamente.',
        });
       }
    } finally {
        // A short delay to allow the share dialog to close gracefully
        setTimeout(() => setIsSharing(false), 500);
    }
  };

  if (!achievement) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center items-center">
          <DialogTitle className="text-2xl">Compartilhar Conquista</DialogTitle>
           <DialogDescription>
            Mostre ao mundo seu progresso e inspire outras pessoas!
          </DialogDescription>
        </DialogHeader>
        
        <div className="my-4 flex items-center justify-center">
            <div className="transform scale-75 origin-center">
                <AchievementShareCard achievement={achievement} appUrl={appUrl} />
            </div>
        </div>

        <DialogFooter className="flex-col-reverse sm:flex-row sm:gap-2">
           <Button variant="outline" onClick={onClose} className="w-full sm:w-auto">
            Fechar
          </Button>
          {canShare && (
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

        {/* Off-screen card for high-res capture */}
        <div className="absolute left-[-9999px] top-[-9999px]">
            <AchievementShareCard ref={shareCardRef} achievement={achievement} appUrl={appUrl} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
