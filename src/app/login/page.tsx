
'use client';

import { useContext } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { AuthContext } from '@/contexts/auth-context';
import { Target, User, Mail, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const { signInWithGoogle, signInAnonymously } = useContext(AuthContext);
  const router = useRouter();
  const { toast } = useToast();

  const isFirebaseConfigured = process.env.NEXT_PUBLIC_FIREBASE_API_KEY && process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== 'CHANGE_ME';

  const handleGoogleSignIn = async () => {
    if (!isFirebaseConfigured) return;
    try {
      await signInWithGoogle();
      router.push('/');
    } catch (error: any) {
      console.error("Google Sign-In Error", error);
      let description = "Não foi possível fazer login com o Google. Tente novamente.";
      if (error.code === 'auth/popup-closed-by-user') {
        description = "A janela de login foi fechada antes da conclusão. Tente novamente.";
      } else if (error.code === 'auth/popup-blocked-by-browser') {
        description = "O login foi bloqueado pelo seu navegador. Por favor, habilite os pop-ups para este site.";
      } else if (error.code) {
        description = `Ocorreu um erro: ${error.code}. Verifique a configuração do provedor de login no console do Firebase.`;
      }
      
      toast({
        variant: "destructive",
        title: "Erro de Login",
        description: description,
      });
    }
  };
  
  const handleAnonymousSignIn = async () => {
    if (!isFirebaseConfigured) return;
    try {
      await signInAnonymously();
      router.push('/');
    } catch (error: any) {
       console.error("Anonymous Sign-In Error", error);
       toast({
        variant: "destructive",
        title: "Erro de Login",
        description: `Não foi possível entrar como anônimo. Erro: ${error.code || 'desconhecido'}. Verifique a configuração no console do Firebase.`
      });
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 font-body">
        <Card className="w-full max-w-sm shadow-lg animate-in fade-in-50 duration-500">
          <CardHeader className="text-center">
            <div className="mx-auto bg-primary text-primary-foreground rounded-full p-3 w-fit mb-4">
              <Target className="h-8 w-8" />
            </div>
            <CardTitle className="text-3xl font-headline">Bem-vindo(a)!</CardTitle>
            <CardDescription className="text-base">
              Faça login para salvar seu progresso e acessar de qualquer lugar.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isFirebaseConfigured ? (
              <>
                <Button onClick={handleGoogleSignIn} className="w-full text-lg py-6">
                  <Mail className="mr-2 h-5 w-5" /> Entrar com Google
                </Button>
                <Button variant="secondary" onClick={handleAnonymousSignIn} className="w-full text-lg py-6">
                   <User className="mr-2 h-5 w-5" /> Entrar como Anônimo
                </Button>
              </>
            ) : (
              <div className="text-center text-sm text-destructive p-4 bg-destructive/10 rounded-md flex flex-col items-center gap-2">
                <AlertTriangle className="h-6 w-6" />
                <p className="font-semibold">Configuração Incompleta</p>
                <p>As chaves de API do Firebase não foram encontradas. Por favor, configure o arquivo <code>.env</code> para habilitar o login.</p>
              </div>
            )}
          </CardContent>
          <CardFooter>
             <p className="text-xs text-muted-foreground text-center">
                <strong className="text-destructive">Atenção:</strong> Ao entrar como <strong className="text-destructive">anônimo</strong>, seus dados ficam salvos <strong>apenas neste navegador</strong> e serão perdidos se você limpar o cache. Compras na loja não são permitidas neste modo. Para uma experiência completa, use o login com Google.
             </p>
          </CardFooter>
        </Card>
    </main>
  );
}
