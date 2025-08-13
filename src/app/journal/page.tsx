

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/contexts/auth-context';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

import SplashScreen from '@/components/splash-screen';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ArrowLeft, Star, BookHeart, Save, Loader2, Sparkles, Target } from 'lucide-react';
import type { JournalEntry } from '@/lib/constants';
import { suggestGoalFromJournal } from '@/app/actions';
import type { SuggestGoalOutput } from '@/app/actions';

const formSchema = z.object({
  content: z.string().min(10, 'Sua reflexão precisa ter pelo menos 10 caracteres.').max(5000, 'Sua reflexão não pode exceder 5000 caracteres.'),
});

export default function JournalPage() {
  const { isUserDataLoading, journalEntries, handleSaveJournalEntry } = useAuth();
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [analyzedEntry, setAnalyzedEntry] = useState<JournalEntry | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [goalSuggestion, setGoalSuggestion] = useState<SuggestGoalOutput | null>(null);

  const todayISO = new Date().toISOString().split('T')[0];
  const todaysEntry = journalEntries.find(entry => entry.id === todayISO);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: todaysEntry?.content || '',
    },
  });

  useEffect(() => {
    form.reset({ content: todaysEntry?.content || '' });
  }, [todaysEntry, form]);

  const onSubmit = async (values: z.infer<typeof formSchema>,) => {
    setIsSaving(true);
    const success = await handleSaveJournalEntry(values.content);
    if (success) {
      const savedEntry = { id: todayISO, date: todayISO, content: values.content };
      setAnalyzedEntry(savedEntry);
    }
    setIsSaving(false);
  };

  const handleAnalyze = async () => {
    if (!analyzedEntry) return;
    setIsAnalyzing(true);
    setGoalSuggestion(null);
    try {
      const suggestion = await suggestGoalFromJournal({ journalEntry: analyzedEntry.content });
      setGoalSuggestion(suggestion);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  const handleCreateGoalFromSuggestion = () => {
    if (!goalSuggestion) return;
    const params = new URLSearchParams({
        isSuggestion: 'true',
        target: goalSuggestion.suggestedTarget,
        microGoal: goalSuggestion.suggestedMicroGoal,
        category: goalSuggestion.category,
        goalType: 'continuous',
    });
    router.push(`/?${params.toString()}`);
  };

  if (isUserDataLoading) {
    return <SplashScreen />;
  }

  return (
    <>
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
              <BookHeart className="w-8 h-8 text-primary" />
              <h1 className="text-3xl font-bold">Diário Emocional</h1>
            </div>
          </header>

          <div className="space-y-6 animate-in fade-in-50 duration-500">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle>Reflexão de Hoje</CardTitle>
                <CardDescription>Como foi o seu dia? O que está em seu coração?</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="content"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Textarea
                              placeholder="Escreva livremente sobre seus pensamentos, sentimentos ou orações..."
                              className="min-h-[150px] text-base"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isSaving || !form.formState.isDirty} className="w-full">
                      {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                      {todaysEntry ? 'Atualizar Entrada' : 'Salvar Entrada'}
                    </Button>
                  </form>
                </Form>
              </CardContent>
              {analyzedEntry && (
                <CardFooter>
                  <Button onClick={handleAnalyze} disabled={isAnalyzing} variant="secondary" className="w-full">
                    {isAnalyzing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Analisar com IA e Sugerir Meta
                  </Button>
                </CardFooter>
              )}
            </Card>

            <Card className="shadow-md">
              <CardHeader>
                <CardTitle>Seu Histórico</CardTitle>
                <CardDescription>Relembre sua jornada e suas reflexões passadas.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {journalEntries.length > 0 ? (
                  journalEntries.map((entry) => (
                    <Card key={entry.id} className="bg-muted/50">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg text-primary">
                          {format(parseISO(entry.date), "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground whitespace-pre-wrap">{entry.content}</p>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-10 text-muted-foreground">
                    <p>Você ainda não escreveu nenhuma entrada no diário.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Dialog open={!!goalSuggestion} onOpenChange={() => setGoalSuggestion(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Sparkles className="text-accent" /> Sugestão de Meta da IA</DialogTitle>
            <DialogDescription>
              Com base em sua reflexão, identificamos uma oportunidade de crescimento.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Alert>
              <Target className="h-4 w-4" />
              <AlertTitle>Alvo Sugerido</AlertTitle>
              <AlertDescription>{goalSuggestion?.suggestedTarget}</AlertDescription>
            </Alert>
            <Alert>
               <Target className="h-4 w-4" />
              <AlertTitle>Primeira Micro Meta</AlertTitle>
              <AlertDescription>{goalSuggestion?.suggestedMicroGoal}</AlertDescription>
            </Alert>
             <Alert>
               <Sparkles className="h-4 w-4" />
              <AlertTitle>Categoria Sugerida</AlertTitle>
              <AlertDescription>{goalSuggestion?.category}</AlertDescription>
            </Alert>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setGoalSuggestion(null)}>Fechar</Button>
            <Button onClick={handleCreateGoalFromSuggestion}>Criar esta Meta</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
