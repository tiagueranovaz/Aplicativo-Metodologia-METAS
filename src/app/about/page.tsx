
'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  CheckCircle,
  Coffee,
  CalendarClock,
  Sparkles,
  SmilePlus,
  Trophy,
  Share2,
  BookHeart,
  ShoppingCart,
  KeyRound,
  Star,
  GraduationCap,
  Anchor,
  BookOpen,
  Layers,
  HeartHandshake,
  CalendarPlus,
  Instagram,
  Youtube,
  Facebook
} from 'lucide-react';

const FeatureItem = ({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description: string }) => (
  <div className="flex items-start gap-4">
    <div className="flex-shrink-0 mt-1">
      <div className="p-2 bg-primary/10 rounded-full">
        <Icon className="h-5 w-5 text-primary" />
      </div>
    </div>
    <div>
      <h4 className="font-semibold text-card-foreground">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  </div>
);

export default function AboutPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
      <div className="w-full max-w-3xl space-y-6">
        <header className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            aria-label="Voltar"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </Button>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">🚀 Metodologia M.E.T.A.S</h1>
          </div>
        </header>

        <Card className="shadow-lg animate-in fade-in-50 duration-500 text-center border-2 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl text-primary font-headline">
              Sua Nova Rotina Começa Agora
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold text-muted-foreground">
              "Transforme grandes sonhos em ações pequenas, constantes e poderosas."
            </p>
             <p className="mt-4 text-base max-w-xl mx-auto">
              O M.E.T.A.S ajuda pessoas reais a alcançarem objetivos altos com passos simples e diários. Um app de metas com propósito emocional, espiritual e prático.
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg animate-in fade-in-50 duration-700 delay-200">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Um Universo de Ferramentas</CardTitle>
            <CardDescription>Tudo o que você precisa para sua jornada de constância.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
            <FeatureItem icon={Layers} title="Modelos de Metas Flexíveis" description="Defina por tempo, alvo acumulativo ou como um hábito contínuo." />
            <FeatureItem icon={CalendarClock} title="Frequência Personalizada" description="Adapte as metas ao seu ritmo: diário, semanal, dias alternados e mais." />
            <FeatureItem icon={SmilePlus} title="Check-in e Humor" description="Rastreie seu progresso e seu estado emocional a cada passo." />
            <FeatureItem icon={Trophy} title="Conquistas e Recompensas" description="Ganhe pontos e selos por sua consistência e desbloqueie conteúdos." />
            <FeatureItem icon={Coffee} title="O 'Café' Salvador" description="Use um respiro para não quebrar a sequência em dias difíceis." />
            <FeatureItem icon={CalendarPlus} title="Sincronia com Agenda" description="Adicione suas micro metas ao Google Agenda para não se esquecer." />
            <FeatureItem icon={Sparkles} title="Motivação com IA" description="Receba insights e frases de apoio para manter a chama acesa." />
            <FeatureItem icon={BookHeart} title="Diário Emocional com IA" description="Use o Modo Reflexão para aprofundar seu autoconhecimento e receber sugestões de metas." />
            <FeatureItem icon={ShoppingCart} title="Loja M.E.T.A.S" description="Adquira cursos e jornadas de compra única ou assine o plano Premium." />
            <FeatureItem icon={GraduationCap} title="Curso 'A Meta do M.E.T.A.S'" description="Aprenda a filosofia do app e ganhe seu certificado." />
            <FeatureItem icon={Anchor} title="Curso 'Fundamentos da Fé'" description="Fortaleça as bases do seu relacionamento com Cristo em uma jornada guiada." />
            <FeatureItem icon={BookOpen} title="Jornada '52 Semanas e Um Caminho'" description="Um ano de devocionais com áudio-leitura por IA para seu crescimento espiritual." />
            <FeatureItem icon={Star} title="Plano Premium Completo" description="Metas ilimitadas, zero anúncios e acesso a recursos exclusivos." />
          </CardContent>
        </Card>

        <Card className="shadow-lg animate-in fade-in-50 duration-900 delay-400 text-center">
            <CardContent className="p-6">
                 <p className="text-xl italic text-muted-foreground">
                    “Trace metas ridiculamente fáceis para alcançar objetivos estupidamente altos.”
                </p>
                <p className="text-sm font-semibold text-primary mt-2">- A Filosofia M.E.T.A.S</p>
            </CardContent>
        </Card>

        <Card className="shadow-xl animate-in fade-in-50 duration-1000 delay-500 text-center bg-accent text-accent-foreground">
            <CardHeader>
                <CardTitle className="text-2xl">Comece agora.</CardTitle>
                <CardDescription className="text-accent-foreground/90 text-base">Porque o objetivo é alto, mas o próximo passo é simples.</CardDescription>
            </CardHeader>
            <CardFooter className="flex-col gap-3">
                 <Button onClick={() => router.push('/')} size="lg" variant="secondary" className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 w-full max-w-xs mx-auto">
                    Voltar ao App
                 </Button>
                 <p className="text-xs opacity-80">metodologiameta.oitavavida.com.br</p>
            </CardFooter>
        </Card>
        
        <Card className="shadow-lg animate-in fade-in-50 duration-700 delay-200">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="flex-shrink-0">
                <div className="p-3 bg-primary/10 rounded-full">
                    <HeartHandshake className="h-7 w-7 text-primary" />
                </div>
            </div>
            <div>
              <CardTitle className="text-2xl text-primary">Sobre o Projeto Oitava Vida</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-base text-muted-foreground px-6 sm:px-8">
            <p>
              O Projeto Oitava Vida nasceu da convicção de que a verdadeira transformação começa de dentro para fora — e que cada ser humano carrega em si um propósito maior do que pode imaginar. Este projeto une tecnologia, espiritualidade e autoconhecimento para gerar ferramentas que ajudem pessoas a romperem ciclos, vencerem a procrastinação e acessarem uma vida mais plena, com propósito e direção.
            </p>
             <p className="font-semibold text-primary/90">
              O App M.E.T.A.S é o primeiro passo dessa missão.
            </p>
            <div className="text-center pt-2">
                 <Button asChild variant="link">
                    <a href="https://www.facebook.com/tiago.novaz.2017" target="_blank" rel="noopener noreferrer">
                        Conheça o Desenvolvedor
                    </a>
                </Button>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg animate-in fade-in-50 duration-700 delay-200">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Conecte-se Conosco</CardTitle>
            <CardDescription>Faça parte da nossa comunidade e acompanhe as novidades.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Button asChild variant="outline" size="lg">
              <a href="https://www.instagram.com/o_projetooitavavida" target="_blank" rel="noopener noreferrer">
                <Instagram className="mr-2 h-5 w-5" />
                Instagram
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://www.youtube.com/@projetooitavida" target="_blank" rel="noopener noreferrer">
                <Youtube className="mr-2 h-5 w-5" />
                YouTube
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://www.facebook.com/profile.php?id=61577137348696" target="_blank" rel="noopener noreferrer">
                <Facebook className="mr-2 h-5 w-5" />
                Facebook
              </a>
            </Button>
          </CardContent>
        </Card>

      </div>
    </main>
  );
}
