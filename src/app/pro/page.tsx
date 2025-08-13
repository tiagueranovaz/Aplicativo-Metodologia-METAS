
'use client';

import React, { Suspense } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ArrowLeft, ShoppingCart, BookHeart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import SplashScreen from '@/components/splash-screen';


function ProPageComponent() {
  const router = useRouter();
  const { user } = useAuth();
    
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-4xl space-y-8">
        <header className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push('/')}><ArrowLeft className="w-6 h-6 text-primary" /></Button>
          <div className="flex items-center gap-2 text-primary">
            <ShoppingCart className="w-8 h-8 text-accent" />
            <h1 className="text-3xl font-bold">Vitrine M.E.T.A.S</h1>
          </div>
        </header>
        
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl sm:text-3xl text-primary">Nossos Produtos</CardTitle>
                <CardDescription className="text-base">
                    Conheça outros produtos e conteúdos do Projeto Oitava Vida para acelerar sua jornada.
                </CardDescription>
            </CardHeader>
        </Card>

        <section className="space-y-4 pt-8">
            <h2 className="text-2xl font-bold text-center text-primary flex items-center justify-center gap-2"><BookHeart /> Livros e Cursos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle>Estamos saindo da escravidão?</CardTitle>
                        <CardDescription>A Verdade Por Trás da Liberdade Financeira - eBook Kindle</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-sm">Um livro que desafia a visão tradicional sobre finanças e te convida a uma jornada de verdadeira liberdade, alinhada com princípios eternos.</p>
                    </CardContent>
                    <CardFooter>
                       <Button asChild className="w-full">
                           <a href="https://www.amazon.com.br/dp/B0CXR121M3" target="_blank" rel="noopener noreferrer">
                               Ver na Amazon
                           </a>
                       </Button>
                    </CardFooter>
                </Card>
            </div>
        </section>
      </div>
    </main>
  );
}

export default function ProPage() {
    return (
        <Suspense fallback={<SplashScreen />}>
            <ProPageComponent />
        </Suspense>
    )
}
