

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

import SplashScreen from '@/components/splash-screen';
import OnboardingTour from '@/components/onboarding-tour';
import UserAvatar from '@/components/user-avatar';
import DeleteAccountButton from '@/components/delete-account-button';
import AchievementsList from '@/components/achievements-list';
import { ACHIEVEMENTS } from '@/lib/constants';

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { ArrowLeft, Target, Trophy, PlayCircle, LogOut, Star, Settings, BarChart3, Coffee, CheckCircle2, BookOpen, BookHeart, UserCheck, Loader2, GraduationCap, Anchor, ShoppingCart, Shield, BookMarked, ChevronDown, ChevronUp } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import NotificationToggle from '@/components/notification-toggle';
import { setNickname, joinLeaderboard } from '@/app/user-actions';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const nicknameSchema = z.object({
  nickname: z.string()
    .min(3, "O apelido deve ter pelo menos 3 caracteres.")
    .max(15, "O apelido não pode ter mais de 15 caracteres.")
    .regex(/^[a-zA-Z0-9_]+$/, "Use apenas letras, números e underline (_)"),
});

const goalTypeMap: { [key: string]: string } = {
    continuous: 'Hábito Contínuo',
    time: 'Meta com Prazo',
    target: 'Meta com Alvo'
};

const GOALS_CONDENSED_LIMIT = 3;

export default function ProfilePage() {
  const {
    user,
    signOutUser,
    goals,
    points,
    premiumStatus,
    coffees,
    nickname,
    setNickname: setNicknameInContext,
    isInLeaderboard,
    setIsInLeaderboard,
    purchasedProducts,
    achievements,
  } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isReplayingTour, setIsReplayingTour] = useState(false);
  const [isSavingNickname, setIsSavingNickname] = useState(false);
  const [isJoiningLeaderboard, setIsJoiningLeaderboard] = useState(false);
  const [isGoalsExpanded, setIsGoalsExpanded] = useState(false);
  
  const hasCourseMeta = purchasedProducts.includes('course_meta');
  const hasCourseFaith = purchasedProducts.includes('course_faith');
  
  const isGoalsCollapsible = goals.length > GOALS_CONDENSED_LIMIT;
  const goalsToShow = isGoalsCollapsible && !isGoalsExpanded ? goals.slice(0, GOALS_CONDENSED_LIMIT) : goals;

  const form = useForm<z.infer<typeof nicknameSchema>>({
    resolver: zodResolver(nicknameSchema),
    defaultValues: { nickname: '' },
  });

  const handleReplayTour = () => setIsReplayingTour(true);
  const handleReplayTourComplete = () => setIsReplayingTour(false);

  const onNicknameSubmit = async (values: z.infer<typeof nicknameSchema>) => {
    if (!user) return;
    setIsSavingNickname(true);
    const result = await setNickname(user.uid, values.nickname);

    if (result.success) {
      setNicknameInContext(values.nickname);
      toast({ title: "Apelido salvo!", description: "Agora você pode entrar para o Ranking M.E.T.A.S!" });
    } else {
      toast({
        variant: "destructive",
        title: "Erro ao salvar apelido",
        description: result.message
      });
    }

    setIsSavingNickname(false);
    form.reset();
  };

  const handleJoinLeaderboard = async () => {
    if (!user) return;
    setIsJoiningLeaderboard(true);
    const result = await joinLeaderboard(user.uid);
    if (result.success) {
      setIsInLeaderboard(true);
      toast({ title: result.message });
    } else {
      toast({ variant: 'destructive', title: 'Erro ao entrar no ranking', description: result.message });
    }
    setIsJoiningLeaderboard(false);
  };


  if (!user) {
    return <SplashScreen />;
  }

  if (isReplayingTour) {
    return <OnboardingTour onComplete={handleReplayTourComplete} />;
  }
  
  const expiryDate = premiumStatus.expires 
    ? format(premiumStatus.expires, "dd 'de' MMMM 'de' yyyy", { locale: ptBR }) 
    : null;

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-2xl space-y-6">
        <header className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/')}
            aria-label="Voltar para o painel de metas"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </Button>
          <h1 className="text-3xl font-bold text-primary">Meu Perfil</h1>
        </header>

        <Card className="shadow-md animate-in fade-in-25 duration-300">
          <CardContent className="p-6 flex items-center gap-4">
              <UserAvatar userId={user.uid} nickname={nickname} photoURL={user.photoURL} className="w-20 h-20" />
              <div className="flex-grow">
                  <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-bold text-primary">{nickname || user.displayName || 'Usuário'}</h2>
                      <Button asChild variant="ghost" size="icon" className="text-muted-foreground">
                          <a href="#settings-section" aria-label="Ir para configurações">
                              <Settings className="h-5 w-5" />
                          </a>
                      </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">{user.email || 'Usuário Anônimo'}</p>
              </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-md animate-in fade-in-25 duration-300">
            <CardHeader>
                <CardTitle className="text-primary">Evolua sua Jornada</CardTitle>
                <CardDescription>Conheça outros produtos e conteúdos do Projeto Oitava Vida.</CardDescription>
            </CardHeader>
            <CardFooter>
                <Button onClick={() => router.push('/pro')} className="w-full">
                    <ShoppingCart className="mr-2 h-5 w-5" /> Acessar a Vitrine M.E.T.A.S
                </Button>
            </CardFooter>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="shadow-md animate-in fade-in-25 duration-300">
            <CardContent className="p-4 flex items-center gap-4">
                <Trophy className="h-8 w-8 text-accent" />
                <div>
                <p className="font-semibold text-primary">Pontos M.E.T.A.S</p>
                <p className="text-2xl font-bold text-muted-foreground">
                    {points}
                </p>
                </div>
            </CardContent>
            </Card>
            <Card className="shadow-md animate-in fade-in-25 duration-300">
            <CardContent className="p-4 flex items-center gap-4">
                <Coffee className="h-8 w-8 text-accent" />
                <div>
                <p className="font-semibold text-primary">Cafés para Respiro</p>
                <p className="text-2xl font-bold text-muted-foreground">
                    {coffees.available}
                </p>
                </div>
            </CardContent>
            </Card>
        </div>

        <AchievementsList unlockedIds={achievements} allAchievements={ACHIEVEMENTS} variant="full" />

        <Card className="shadow-md">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl"><Trophy className="w-5 h-5" /> Ranking M.E.T.A.S</CardTitle>
                <CardDescription>
                    {nickname ? 'Veja sua posição na jornada de constância e inspire-se com outros usuários.' : 'Crie um apelido para participar do ranking e ver sua posição.'}
                </CardDescription>
            </CardHeader>
            <CardFooter>
              {!nickname ? (
                 <p className="text-sm text-muted-foreground">Crie seu apelido na seção de Configurações para começar.</p>
              ) : isInLeaderboard ? (
                 <Button onClick={() => router.push('/ranking')} className="w-full">
                    Ver Ranking Geral
                </Button>
              ) : (
                <Button onClick={handleJoinLeaderboard} className="w-full" disabled={isJoiningLeaderboard}>
                    {isJoiningLeaderboard ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}
                    Participar do Ranking
                </Button>
              )}
            </CardFooter>
        </Card>
        
        <Card className="shadow-md">
            <CardHeader><CardTitle className="text-2xl">Minhas Jornadas</CardTitle><CardDescription>Acesse os cursos e devocionais que você já desbloqueou.</CardDescription></CardHeader>
             <CardContent className="space-y-4">
                 <Button onClick={() => router.push('/pao-diario')} className="w-full justify-between h-auto py-3">
                    <div className="flex items-center gap-3 text-left"><BookMarked className="w-6 h-6 flex-shrink-0" /><div><p className="font-semibold">100 Pães da Vida</p><p className="text-xs font-normal opacity-80">Jornada de leitura para fortalecer sua fé</p></div></div>
                    <Badge variant="secondary">Gratuito</Badge>
                </Button>
                <Button onClick={() => router.push('/course')} className="w-full justify-between h-auto py-3">
                    <div className="flex items-center gap-3 text-left"><GraduationCap className="w-6 h-6 flex-shrink-0" /><div><p className="font-semibold">A Meta do M.E.T.A.S</p><p className="text-xs font-normal opacity-80">Aprenda a filosofia do app</p></div></div>
                    <Badge variant="secondary">Gratuito</Badge>
                </Button>
                 <Button onClick={() => router.push('/faith-journey')} className="w-full justify-between h-auto py-3">
                    <div className="flex items-center gap-3 text-left"><Anchor className="w-6 h-6 flex-shrink-0" /><div><p className="font-semibold">Fundamentos da Fé</p><p className="text-xs font-normal opacity-80">Fortaleça sua base em Cristo</p></div></div>
                    <Badge variant="secondary">Gratuito</Badge>
                </Button>
                <Button onClick={() => router.push('/devotional')} className="w-full justify-between h-auto py-3">
                    <div className="flex items-center gap-3 text-left"><BookOpen className="w-6 h-6 flex-shrink-0" /><div><p className="font-semibold">52 Semanas e Um Caminho</p><p className="text-xs font-normal opacity-80">Seu devocional para o ano todo</p></div></div>
                    <Badge variant="secondary">Gratuito</Badge>
                </Button>
                 <Button onClick={() => router.push('/journey')} className="w-full justify-between h-auto py-3">
                    <div className="flex items-center gap-3 text-left"><BarChart3 className="w-6 h-6 flex-shrink-0" /><div><p className="font-semibold">Minha Jornada</p><p className="text-xs font-normal opacity-80">Visualize seu progresso e humor</p></div></div>
                    <Badge variant="secondary">Gratuito</Badge>
                </Button>
                 <Button onClick={() => router.push('/journal')} className="w-full justify-between h-auto py-3">
                    <div className="flex items-center gap-3 text-left"><BookHeart className="w-6 h-6 flex-shrink-0" /><div><p className="font-semibold">Diário Emocional</p><p className="text-xs font-normal opacity-80">Registre seus pensamentos e sentimentos</p></div></div>
                    <Badge variant="secondary">Gratuito</Badge>
                </Button>
            </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-2xl">Minhas Metas</CardTitle>
            <CardDescription>Seu histórico de alvos e micro metas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {goalsToShow.length > 0 ? (
              goalsToShow.map((goal) => (
                <div key={goal.id} className="p-4 rounded-lg border bg-card">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold flex items-center gap-2 text-primary"><Target className="w-5 h-5" /><span>{goal.target}</span></h3>
                    <div className="flex items-center gap-2">
                       {goal.completed && <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-300"><CheckCircle2 className="mr-1 h-3 w-3"/>Concluída</Badge>}
                       <Badge variant="outline">{goalTypeMap[goal.goalType]}</Badge>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 pl-7">Micro meta: {goal.currentMicroGoal}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-10">
                <p className="text-muted-foreground">Você ainda não definiu nenhuma meta.</p>
                <Button onClick={() => router.push('/')} className="mt-4">Criar minha primeira meta</Button>
              </div>
            )}
          </CardContent>
           {isGoalsCollapsible && (
            <CardFooter>
              <Button
                variant="ghost"
                className="w-full text-muted-foreground"
                onClick={() => setIsGoalsExpanded(!isGoalsExpanded)}
              >
                {isGoalsExpanded ? 'Ver menos' : 'Ver mais'}
                {isGoalsExpanded ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
              </Button>
            </CardFooter>
          )}
        </Card>

        <Card className="shadow-md" id="settings-section">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl"><Settings className="w-5 h-5" /> Configurações</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 divide-y">
                {!nickname ? (
                  <div className="pt-6 first:pt-0">
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onNicknameSubmit)} className="space-y-4">
                        <FormField
                          control={form.control}
                          name="nickname"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-semibold text-card-foreground">Crie seu apelido</FormLabel>
                              <div className="flex gap-2">
                                <FormControl>
                                  <Input placeholder="SeuApelido123" {...field} />
                                </FormControl>
                                <Button type="submit" disabled={isSavingNickname}>
                                  {isSavingNickname ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Salvar'}
                                </Button>
                              </div>
                               <FormMessage />
                               <p className="text-sm text-muted-foreground mt-2">
                                  Este apelido será público no ranking geral. Escolha com sabedoria, ele não poderá ser alterado.
                                </p>
                            </FormItem>
                          )}
                        />
                      </form>
                    </Form>
                  </div>
                ) : (
                  <div className="pt-6 first:pt-0">
                      <div className="flex items-center justify-between">
                          <p className="font-medium text-card-foreground">Seu Apelido</p>
                          <Badge variant="secondary" className="text-base"><UserCheck className="mr-2 h-4 w-4" />{nickname}</Badge>
                      </div>
                  </div>
                )}
                <div className="pt-6">
                    <div className="flex items-center justify-between">
                        <p className="font-medium text-card-foreground">Tema Visual (Beta)</p>
                        <ThemeToggle />
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                       Alterne entre os temas. Caso a mudança não aplique, recarregue a página.
                    </p>
                </div>
                <div className="pt-6">
                  <NotificationToggle />
                </div>
                <div className="pt-6">
                     <h3 className="text-md font-semibold text-destructive">Zona de Perigo</h3>
                     <p className="text-sm text-muted-foreground mt-2 mb-4">
                         A ação abaixo é permanente e não pode ser desfeita.
                     </p>
                    <DeleteAccountButton />
                </div>
            </CardContent>
            <CardFooter className="flex-col sm:flex-row justify-between items-center gap-4 pt-4">
                <Button variant="outline" className="w-full sm:w-auto" onClick={handleReplayTour}><PlayCircle className="mr-2 h-5 w-5" />Rever Tour Inicial</Button>
                {!user.isAnonymous && (
                     <Button variant="ghost" className="w-full sm:w-auto" onClick={signOutUser}><LogOut className="mr-2 h-5 w-5" />Sair</Button>
                )}
            </CardFooter>
        </Card>
      </div>
    </main>
  );
}
