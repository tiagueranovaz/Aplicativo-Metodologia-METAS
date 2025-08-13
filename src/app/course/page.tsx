
'use client';

import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle, Lock, ArrowLeft, GraduationCap, Award } from 'lucide-react';
import { courseData, allCourseSteps } from '@/lib/course';
import SplashScreen from '@/components/splash-screen';
import { cn } from '@/lib/utils';

export default function CoursePage() {
  const { isUserDataLoading, courseProgress } = useAuth();
  const router = useRouter();
  
  if (isUserDataLoading) {
    return <SplashScreen />;
  }
  
  const isCourseCompleted = courseProgress.completedSteps.length === allCourseSteps.length;

  const isStepUnlocked = (stepId: string) => {
    const stepIndex = allCourseSteps.findIndex(s => s.id === stepId);
    if (stepIndex === 0) return true;
    
    const previousStepId = allCourseSteps[stepIndex - 1].id;
    return courseProgress.completedSteps.includes(previousStepId);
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
            <GraduationCap className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">A Meta do M.E.T.A.S</h1>
          </div>
        </header>

        <Card className="shadow-lg animate-in fade-in-50 duration-500">
          <CardHeader>
            <CardTitle>Sua Jornada de Aprendizado</CardTitle>
            <CardDescription>
              Complete os módulos para entender a filosofia por trás do aplicativo e receber seu certificado de conclusão.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible defaultValue="m1" className="w-full">
              {courseData.map((module, moduleIndex) => (
                <AccordionItem value={module.id} key={module.id}>
                  <AccordionTrigger>
                    <div className="text-left">
                      <h3 className="font-semibold text-lg text-primary">Módulo {moduleIndex + 1}: {module.title}</h3>
                      <p className="text-sm font-normal text-muted-foreground">{module.description}</p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 pl-4">
                      {module.steps.map(step => {
                        const isCompleted = courseProgress.completedSteps.includes(step.id);
                        const isUnlocked = isStepUnlocked(step.id);

                        return (
                          <Link href={isUnlocked ? `/course/${step.id}` : '#'} key={step.id} passHref>
                            <div
                              className={cn(
                                'flex items-center gap-4 rounded-lg border p-3 transition-colors',
                                isUnlocked ? 'cursor-pointer hover:bg-muted/50' : 'cursor-not-allowed bg-muted/30',
                                isCompleted && 'border-green-500/50 bg-green-500/5'
                              )}
                            >
                              {isCompleted ? (
                                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                              ) : isUnlocked ? (
                                <step.icon className="h-5 w-5 text-primary flex-shrink-0" />
                              ) : (
                                <Lock className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                              )}
                              <p className={cn('font-medium', !isUnlocked && 'text-muted-foreground')}>{step.title}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
          {isCourseCompleted && (
            <CardFooter>
                <Button onClick={() => router.push('/course/certificate')} className="w-full">
                    <Award className="mr-2 h-5 w-5" /> Ver Meu Certificado
                </Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </main>
  );
}
