
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import DetailsCertificateCard from '@/components/course/details-certificate-card';
import DetailsCertificateShareModal from '@/components/course/details-certificate-share-modal';
import SplashScreen from '@/components/splash-screen';
import { Button } from '@/components/ui/button';
import { Award, Share2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';

export default function DetailsCertificatePage() {
  const { user, nickname, isUserDataLoading } = useAuth();
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  if (isUserDataLoading) {
    return <SplashScreen />;
  }

  const displayName = nickname || user?.displayName || 'Observador(a) Atento(a)';

  return (
    <>
      <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 font-body sm:p-6 md:p-8">
        <div className="w-full max-w-2xl space-y-6 text-center">
            <div className="mx-auto bg-accent/20 text-accent rounded-full p-4 w-fit mb-4 border-4 border-accent/30">
                <Award className="h-10 w-10" />
            </div>
            <h1 className="text-3xl font-bold text-primary">Parabéns! Você concluiu o Protocolo.</h1>
            <Card className="text-left">
                <CardHeader>
                    <CardTitle>Você não apenas completou uma jornada...</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-base text-muted-foreground">
                        Você parou, observou, entendeu — e agora, enxerga o mundo de forma diferente. Foi além do óbvio. Entrou nos bastidores da vida. E saiu maior do que entrou.
                    </p>
                    <div className="space-y-2 rounded-lg bg-muted/50 p-4">
                        <h4 className="font-semibold text-primary">Sua recompensa:</h4>
                        <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> <span className="font-bold">1200 pontos</span> conquistados</p>
                        <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Selo <Badge variant="secondary">Investidor de Si</Badge> desbloqueado</p>
                         <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Avanço na Trilha do Autoconhecimento</p>
                    </div>
                </CardContent>
                <CardFooter>
                    <p className="text-sm italic text-muted-foreground w-full text-center">
                    “A diferença entre quem observa e quem apenas vê... é a mesma diferença entre viver e apenas existir.”
                    </p>
                </CardFooter>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Button size="lg" onClick={() => setIsModalOpen(true)}>
                <Share2 className="mr-2 h-5 w-5" />
                Emitir Meu Certificado
                </Button>
                <Button size="lg" variant="outline" onClick={() => router.push('/')}>
                Voltar à Tela Inicial
                </Button>
            </div>
        </div>
      </main>
      <DetailsCertificateShareModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        userName={displayName}
      />
    </>
  );
}
