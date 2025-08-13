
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
import { Share2, Loader2 } from 'lucide-react';
import DetailsCertificateCard from './details-certificate-card';
import { useToast } from '@/hooks/use-toast';

type DetailsCertificateShareModalProps = {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
};

export default function DetailsCertificateShareModal({
  isOpen,
  onClose,
  userName,
}: DetailsCertificateShareModalProps) {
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
        
        const file = new File([blob], 'meu-certificado-detalhes.png', { type: 'image/png' });
        
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
            files: [file],
            title: 'Eu concluí o Protocolo "Detalhes que Fazem a Diferença"!',
            text: `Aprendi a ver o mundo de uma forma diferente. Junte-se a mim nesta jornada de percepção! #MetodologiaMETA #Detalhes`,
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
          description: error.message || 'Não foi possível compartilhar seu certificado. Tente novamente.',
        });
       }
    } finally {
        setTimeout(() => setIsSharing(false), 500);
    }
  };

  if (!userName) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader className="text-center items-center">
          <DialogTitle className="text-2xl">Compartilhar Certificado</DialogTitle>
           <DialogDescription>
            Inspire outras pessoas com sua nova percepção sobre o mundo!
          </DialogDescription>
        </DialogHeader>
        
        <div className="my-4 flex items-center justify-center">
            <div className="transform scale-90 origin-center">
                <DetailsCertificateCard userName={userName} />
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
                <Share2 className="mr-2 h-4 w-4" />
              )}
              Compartilhar
            </Button>
          )}
        </DialogFooter>

        {/* Off-screen card for high-res capture */}
        <div className="absolute left-[-9999px] top-[-9999px]">
            <DetailsCertificateCard ref={shareCardRef} userName={userName} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
