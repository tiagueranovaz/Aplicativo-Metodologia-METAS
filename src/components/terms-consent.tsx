'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ShieldCheck } from 'lucide-react';

type TermsConsentProps = {
  onAccept: () => void;
};

export default function TermsConsent({ onAccept }: TermsConsentProps) {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 font-body">
      <Card className="w-full max-w-lg shadow-lg animate-in fade-in-50 duration-500">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary text-primary-foreground rounded-full p-3 w-fit mb-4">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <CardTitle className="text-3xl font-headline">Antes de Começar...</CardTitle>
          <CardDescription className="text-base">
            Para usar o Metodologia M.E.T.A.S, você precisa concordar com nossos termos.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 px-6">
          <p className="text-center text-muted-foreground">
            Sua privacidade e a transparência sobre como o app funciona são muito importantes para nós. Por favor, leia os documentos abaixo.
          </p>
          <div className="flex items-center space-x-3 justify-center">
            <Checkbox
              id="terms"
              checked={isChecked}
              onCheckedChange={(checked) => setIsChecked(checked as boolean)}
            />
            <Label htmlFor="terms" className="text-base font-normal cursor-pointer">
              Li e concordo com os Termos de Uso e a Política de Privacidade.
            </Label>
          </div>
          <div className="flex justify-center gap-4 text-primary font-semibold underline">
             <Link href="/terms" target="_blank">Termos de Uso</Link>
             <Link href="/privacy" target="_blank">Política de Privacidade</Link>
             <Link href="/about" target="_blank">Nosso Manifesto</Link>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={onAccept}
            disabled={!isChecked}
            className="w-full text-lg py-6"
          >
            Estou Pronto para Começar!
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
