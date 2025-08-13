
'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookMarked, CheckCircle, Lock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
import { DAILY_BREAD_BLOCKS, DAILY_BREAD_VERSES } from '@/lib/pao-diario';
import { cn } from '@/lib/utils';
import SplashScreen from '@/components/splash-screen';

export default function PaoDiarioPage() {
  const router = useRouter();
  const { dailyBreadProgress, isUserDataLoading } = useAuth();

  if (isUserDataLoading) {
    return <SplashScreen />;
  }
  
  const readCount = dailyBreadProgress?.readVerses?.length || 0;
  const progressPercentage = (readCount / 100) * 100;

  const isBlockUnlocked = (blockId: number): boolean => {
    if (blockId === 1) return true;

    const previousBlockVerses = DAILY_BREAD_VERSES.filter(v => v.block === blockId - 1);
    const readVersesSet = new Set(dailyBreadProgress?.readVerses || []);

    return previousBlockVerses.every(v => readVersesSet.has(v.id));
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-2xl space-y-6">
        <header className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/profile')}
            aria-label="Voltar para o perfil"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </Button>
          <div className="flex items-center gap-2">
            <BookMarked className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">100 Pães da Vida</h1>
          </div>
        </header>

        <Card className="shadow-lg animate-in fade-in-50 duration-500">
          <CardHeader>
            <CardTitle>Sua Jornada pela Palavra</CardTitle>
            <CardDescription>
              Leia os 100 versículos essenciais que contam a história da redenção. Marque cada um como lido e fortaleça sua fé, um Pão Diário por vez.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
                <Progress value={progressPercentage} className="h-3" />
                <p className="text-sm font-medium text-center text-muted-foreground">
                    {readCount} de 100 versículos lidos
                </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg animate-in fade-in-50 duration-700">
            <CardContent className="p-4 sm:p-6">
                <Accordion type="single" collapsible defaultValue="block-1" className="w-full">
                {DAILY_BREAD_BLOCKS.map((block) => {
                    const versesInBlock = DAILY_BREAD_VERSES.filter(v => v.block === block.id);
                    const readInBlock = versesInBlock.filter(v => dailyBreadProgress?.readVerses?.includes(v.id)).length;
                    const isCompleted = readInBlock === versesInBlock.length;
                    const isUnlocked = isBlockUnlocked(block.id);

                    return (
                        <AccordionItem value={`block-${block.id}`} key={block.id} disabled={!isUnlocked}>
                            <AccordionTrigger disabled={!isUnlocked} className={cn(!isUnlocked && "cursor-not-allowed")}>
                                <div className="text-left flex items-center gap-3">
                                    {!isUnlocked ? (
                                        <Lock className="h-6 w-6 text-muted-foreground flex-shrink-0" />
                                    ) : isCompleted ? (
                                        <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                                    ) : (
                                        <div className="h-6 w-6 flex-shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                                            {block.id}
                                        </div>
                                    )}
                                    <div className={cn(!isUnlocked && "opacity-60")}>
                                      <h3 className="font-semibold text-lg text-primary">{block.title}</h3>
                                      <p className="text-sm font-normal text-muted-foreground">{readInBlock} / {versesInBlock.length} lidos</p>
                                    </div>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-3 pl-4">
                                {versesInBlock.map(verse => {
                                    const isRead = dailyBreadProgress?.readVerses?.includes(verse.id);
                                    return (
                                        <div
                                            key={verse.id}
                                            onClick={() => router.push(`/pao-diario/leitura/${verse.id}`)}
                                            className={cn(
                                                'flex items-center gap-4 rounded-lg border p-3 transition-colors cursor-pointer hover:bg-muted/50',
                                                isRead && 'border-green-500/50 bg-green-500/5'
                                            )}
                                            >
                                            {isRead ? (
                                                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                                            ) : (
                                                <div className="h-5 w-5 rounded-full border-2 border-primary flex-shrink-0" />
                                            )}
                                            <p className="font-medium">{verse.ref}</p>
                                        </div>
                                    );
                                })}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    );
                })}
                </Accordion>
            </CardContent>
        </Card>

      </div>
    </main>
  );
}
