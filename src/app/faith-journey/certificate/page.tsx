'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import FaithCertificateCard from '@/components/course/faith-certificate-card';
import FaithCertificateShareModal from '@/components/course/faith-certificate-share-modal';
import SplashScreen from '@/components/splash-screen';
import { Button } from '@/components/ui/button';
import { Award, Share2 } from 'lucide-react';

export default function FaithCertificatePage() {
  const { user, nickname, isUserDataLoading } = useAuth();
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  if (isUserDataLoading) {
    return <SplashScreen />;
  }

  const displayName = nickname || user?.displayName || 'Discípulo(a) Fiel';

  return (
    <>
      <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 font-body sm:p-6 md:p-8">
        <div className="w-full max-w-2xl space-y-6 text-center">
          <div className="mx-auto bg-accent/20 text-accent rounded-full p-4 w-fit mb-4 border-4 border-accent/30">
            <Award className="h-10 w-10" />
          </div>
          <h1 className="text-3xl font-bold text-primary">Parabéns pela Conclusão!</h1>
          <p className="text-lg text-muted-foreground">
            Você completou a jornada "Fundamentos da Fé" e fortaleceu as bases do seu relacionamento com Cristo.
          </p>
          
          <div className="flex justify-center pt-4">
             <FaithCertificateCard userName={displayName} />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button size="lg" onClick={() => setIsModalOpen(true)}>
              <Share2 className="mr-2 h-5 w-5" />
              Compartilhar Certificado
            </Button>
            <Button size="lg" variant="outline" onClick={() => router.push('/')}>
              Voltar ao Início
            </Button>
          </div>
        </div>
      </main>
      <FaithCertificateShareModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        userName={displayName}
      />
    </>
  );
}
