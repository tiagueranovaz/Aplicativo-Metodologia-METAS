
'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FileText } from 'lucide-react';

export default function TermsPage() {
  const router = useRouter();
  const lastUpdateDate = "24 de Julho de 2024";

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
            <FileText className="w-7 h-7 text-primary" />
            <h1 className="text-3xl font-bold">Termos de Uso</h1>
          </div>
        </header>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Última atualização: {lastUpdateDate}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-base text-muted-foreground prose prose-sm dark:prose-invert">
            <section>
              <h3 className="font-semibold text-primary">1. ACEITAÇÃO DOS TERMOS</h3>
              <p>Ao acessar ou utilizar o aplicativo <strong>Metodologia M.E.T.A.S</strong>, você concorda com estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deve utilizar o aplicativo.</p>
            </section>
            
            <section>
              <h3 className="font-semibold text-primary">2. DESCRIÇÃO DO APLICATIVO</h3>
              <p>O aplicativo Metodologia M.E.T.A.S é uma plataforma de crescimento pessoal e espiritual baseada na filosofia de que "metas ridiculamente fáceis alcançam objetivos estupidamente altos". Por meio de ferramentas gamificadas, cursos, devocionais, relatórios e integração com serviços externos, o usuário desenvolve constância e foco em pequenas ações diárias.</p>
            </section>
            
            <section>
              <h3 className="font-semibold text-primary">3. CADASTRO E CONTA</h3>
              <p>3.1. O acesso ao aplicativo pode ser feito de forma anônima ou utilizando uma conta Google.</p>
              <p>3.2. É de responsabilidade do usuário manter a segurança de sua conta e informar dados verdadeiros.</p>
              <p>3.3. O usuário pode excluir sua conta a qualquer momento por meio das configurações do app. A exclusão é irreversível.</p>
            </section>
            
            <section>
              <h3 className="font-semibold text-primary">4. PLANOS E PAGAMENTOS</h3>
              <p>4.1. O app oferece uma versão gratuita com limitações e uma versão <strong>Premium</strong>, com recursos exclusivos.</p>
              <p>4.2. A contratação do plano Premium pode ser feita por assinatura mensal ou anual.</p>
              <p>4.3. Compras únicas de conteúdo (ex: cursos e devocionais) também estão disponíveis por meio da Loja M.E.T.A.S</p>
              <p>4.4. Os pagamentos são processados por plataformas seguras de terceiros, como Stripe e Google Play.</p>
            </section>

            <section>
                <h3 className="font-semibold text-primary">5. USO PERMITIDO E PROIBIDO</h3>
                <p>5.1. O usuário compromete-se a utilizar o aplicativo de forma ética, sem fins ilegais, abusivos ou que prejudiquem terceiros.</p>
                <p>5.2. É proibido:</p>
                <ul className="list-disc pl-5">
                    <li>Violar a integridade dos sistemas do app;</li>
                    <li>Utilizar o app para fins comerciais sem autorização;</li>
                    <li>Copiar ou distribuir conteúdos protegidos do app.</li>
                </ul>
            </section>

            <section>
                <h3 className="font-semibold text-primary">6. CANCELAMENTO E EXCLUSÃO</h3>
                <p>O usuário pode cancelar sua assinatura a qualquer momento. Os conteúdos adquiridos de forma vitalícia continuarão disponíveis até a exclusão da conta. A exclusão da conta remove permanentemente todos os dados do usuário.</p>
            </section>

            <section>
                <h3 className="font-semibold text-primary">7. PROPRIEDADE INTELECTUAL</h3>
                <p>Todo o conteúdo presente no aplicativo (textos, layout, logotipo, metodologia, cursos, devocionais, etc.) pertence ao <strong>Projeto Oitava Vida</strong>, sob responsabilidade de <strong>Tiago Wiliam Johann Novaz – MEI (CNPJ 46.101.417/0001-41)</strong>. É proibida qualquer reprodução sem autorização expressa.</p>
            </section>

            <section>
                <h3 className="font-semibold text-primary">8. LIMITAÇÃO DE RESPONSABILIDADE</h3>
                <p>8.1. O aplicativo oferece orientações motivacionais e espirituais, mas não substitui acompanhamento psicológico, psiquiátrico, médico ou espiritual especializado.</p>
                <p>8.2. O desenvolvedor não se responsabiliza por falhas na rede, serviços de terceiros ou eventuais perdas causadas por mau uso.</p>
            </section>

            <section>
                <h3 className="font-semibold text-primary">9. ALTERAÇÕES DOS TERMOS</h3>
                <p>Estes termos podem ser atualizados a qualquer momento. A versão mais recente estará sempre disponível no aplicativo. O uso contínuo após alterações será interpretado como concordância com os novos termos.</p>
            </section>

            <section>
                <h3 className="font-semibold text-primary">10. CONTATO E SUPORTE</h3>
                <p>Em caso de dúvidas, sugestões ou solicitações, o usuário pode entrar em contato pelo e-mail:<br/>
                📩 <strong><a href="mailto:contato@oitavavida.com.br" className="text-primary hover:underline">contato@oitavavida.com.br</a></strong></p>
            </section>

          </CardContent>
          <CardFooter>
             <Button onClick={() => router.back()} className="w-full max-w-sm mx-auto">
                Voltar
             </Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
