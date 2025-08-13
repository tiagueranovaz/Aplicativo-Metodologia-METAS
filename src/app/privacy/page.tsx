
'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export default function PrivacyPage() {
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
            <ShieldCheck className="w-7 h-7 text-primary" />
            <h1 className="text-3xl font-bold">Política de Privacidade</h1>
          </div>
        </header>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Última atualização: {lastUpdateDate}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-base text-muted-foreground prose prose-sm dark:prose-invert">
            
            <section>
              <h3 className="font-semibold text-primary">1. INTRODUÇÃO</h3>
              <p>O aplicativo <strong>Metodologia M.E.T.A.S</strong>, desenvolvido sob o Projeto Oitava Vida, respeita a sua privacidade e está comprometido com a proteção de seus dados pessoais. Esta política explica como suas informações são coletadas, usadas e protegidas ao utilizar o aplicativo.</p>
            </section>
            
            <section>
              <h3 className="font-semibold text-primary">2. QUEM SOMOS</h3>
              <p><strong>Razão Social:</strong> Tiago Wiliam Johann Novaz – MEI</p>
              <p><strong>CNPJ:</strong> 46.101.417/0001-41</p>
              <p><strong>Responsável:</strong> Projeto Oitava Vida</p>
              <p><strong>E-mail para contato:</strong> <a href="mailto:contato@oitavavida.com.br" className="text-primary hover:underline">contato@oitavavida.com.br</a></p>
            </section>
            
            <section>
              <h3 className="font-semibold text-primary">3. DADOS COLETADOS</h3>
              <h4 className="font-medium text-card-foreground">3.1. Durante o uso do aplicativo:</h4>
              <ul className="list-disc pl-5">
                <li>Nome (caso fornecido no login com Google)</li>
                <li>E-mail (apenas para login e autenticação)</li>
                <li>Foto de perfil (caso logado com conta Google)</li>
                <li>Apelido criado pelo usuário</li>
                <li>Informações de progresso: metas, check-ins, humor, devocionais adquiridos, pontos, conquistas etc.</li>
                <li>Dados de navegação no app (via Firebase Analytics)</li>
                <li>Informações sobre compras (Stripe ou Google Pay – não armazenamos dados bancários)</li>
              </ul>
              <h4 className="font-medium text-card-foreground mt-4">3.2. Dados sensíveis:</h4>
              <p>O app permite que o usuário registre emoções, reflexões e aspectos da vida pessoal no <strong>Diário Emocional</strong>. Essas informações são <strong>privadas e criptografadas</strong>, e utilizadas apenas para gerar sugestões personalizadas pela IA, nunca para compartilhamento externo.</p>
            </section>
            
            <section>
                <h3 className="font-semibold text-primary">4. USO DAS INFORMAÇÕES</h3>
                <p>Os dados são utilizados para:</p>
                <ul className="list-disc pl-5">
                    <li>Personalizar sua experiência no app</li>
                    <li>Gerar relatórios, insights e mensagens motivacionais</li>
                    <li>Liberar conquistas e manter histórico de progresso</li>
                    <li>Processar assinaturas e compras</li>
                    <li>Melhorar o funcionamento e a usabilidade do aplicativo</li>
                    <li>Enviar lembretes por notificações (caso autorizadas)</li>
                </ul>
            </section>

            <section>
                <h3 className="font-semibold text-primary">5. COMPARTILHAMENTO DE DADOS</h3>
                <p>Seus dados <strong>não são vendidos</strong> nem compartilhados com terceiros, exceto:</p>
                <ul className="list-disc pl-5">
                    <li><strong>Google (Firebase, Agenda, Login)</strong>: para funcionalidades de autenticação, notificações e sincronização.</li>
                    <li><strong>Stripe / Google Pay</strong>: para processamento de pagamentos.</li>
                    <li><strong>Serviços de IA integrados</strong>: usados para gerar mensagens motivacionais e leitura por voz, de forma anônima.</li>
                </ul>
            </section>

            <section>
                <h3 className="font-semibold text-primary">6. ARMAZENAMENTO E SEGURANÇA</h3>
                <ul className="list-disc pl-5">
                    <li>Seus dados são armazenados de forma segura em servidores do <strong>Google Firebase</strong>, com criptografia em trânsito e em repouso.</li>
                    <li>O aplicativo segue boas práticas de segurança digital.</li>
                    <li>O usuário pode <strong>excluir sua conta</strong> a qualquer momento, o que apagará <strong>todos os dados pessoais definitivamente</strong>.</li>
                </ul>
            </section>

            <section>
                <h3 className="font-semibold text-primary">7. DIREITOS DO USUÁRIO</h3>
                <p>Você pode, a qualquer momento:</p>
                <ul className="list-disc pl-5">
                    <li>Acessar seus dados pessoais</li>
                    <li>Corrigir dados imprecisos</li>
                    <li>Solicitar exclusão da conta</li>
                    <li>Revogar o consentimento de uso de dados não essenciais</li>
                </ul>
            </section>

            <section>
                <h3 className="font-semibold text-primary">8. COOKIES E TECNOLOGIAS</h3>
                <p>O app não utiliza cookies tradicionais, mas tecnologias similares podem ser utilizadas por <strong>serviços de terceiros</strong> (ex: Analytics, AdSense).</p>
            </section>

            <section>
                <h3 className="font-semibold text-primary">9. ANÚNCIOS</h3>
                <p>Usuários da versão gratuita visualizarão <strong>anúncios gerenciados pelo Google AdSense</strong>. Esses anúncios são baseados em interesses, mas você pode desativar a personalização no seu dispositivo.</p>
            </section>

            <section>
                <h3 className="font-semibold text-primary">10. ALTERAÇÕES NESTA POLÍTICA</h3>
                <p>Esta política pode ser atualizada a qualquer momento. A versão mais recente estará sempre disponível no aplicativo. Recomendamos que o usuário revise periodicamente este documento.</p>
            </section>
            
            <section>
                <h3 className="font-semibold text-primary">11. CONTATO</h3>
                <p>Dúvidas ou solicitações relacionadas à privacidade podem ser enviadas para:<br/>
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
