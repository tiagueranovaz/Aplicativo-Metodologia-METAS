

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import type { Goal, CheckIn } from '@/lib/constants';
import { ACHIEVEMENTS } from '@/lib/constants';
import { useToast } from '@/hooks/use-toast';

import SplashScreen from '@/components/splash-screen';
import AdBanner from '@/components/ad-banner';
import MotivationModal from '@/components/goal/motivation-modal';
import TermsConsent from '@/components/terms-consent';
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
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';


const OnboardingTour = dynamic(() => import('@/components/onboarding-tour'), { loading: () => <SplashScreen />, ssr: false });
const GoalSetup = dynamic(() => import('@/components/goal/goal-setup'), { loading: () => <SplashScreen />, ssr: false });
const GoalDashboard = dynamic(() => import('@/components/goal/goal-dashboard'), { loading: () => <SplashScreen />, ssr: false });
const GoalList = dynamic(() => import('@/components/goal/goal-list'), { loading: () => <SplashScreen />, ssr: false });

export default function Home() {
  const {
    user,
    isUserDataLoading,
    hasCompletedOnboarding,
    handleOnboardingComplete,
    goals,
    checkIns,
    moods,
    points,
    achievements,
    premiumStatus,
    highestStreak,
    handleSaveGoal,
    handleCheckIn,
    handleDeleteGoal,
    handleSetNewMicroGoal,
    handleCompleteGoal,
    handleSetMood,
    signOutUser,
    hasAcceptedTerms,
    handleAcceptTerms
  } = useAuth();
  
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);
  const [showSetup, setShowSetup] = useState(false);
  const [goalToEdit, setGoalToEdit] = useState<Goal | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showMotivationModal, setShowMotivationModal] = useState(false);
  const [motivationContext, setMotivationContext] = useState({ goalTarget: '', goalDescription: '', streak: 0 });

  const { toast } = useToast();
  const pathname = usePathname();
  const backPressedOnce = useRef(false);
  const backPressTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (searchParams.get('isSuggestion') === 'true') {
        const goalData: Partial<Goal> = {
            target: searchParams.get('target') || '',
            microGoal: searchParams.get('microGoal') || '',
            category: searchParams.get('category') || '',
            goalType: 'continuous',
            frequency: 'daily',
            microGoalType: 'single',
            currentMicroGoal: searchParams.get('microGoal') || '',
        };
        const newGoalToEdit = { ...goalData, id: 'suggestion' } as Goal;
        setGoalToEdit(newGoalToEdit);
        setShowSetup(true);
        // Clean up URL
        router.replace('/');
    }
  }, [searchParams, router]);

  const handleBackPress = useCallback(() => {
    if (backPressedOnce.current) {
      window.history.back(); // Allow exit on second press
      return;
    }

    backPressedOnce.current = true;
    toast({ description: "Pressione novamente para sair." });
    window.history.pushState(null, '', window.location.href); // Prevent exit on first press

    if (backPressTimer.current) clearTimeout(backPressTimer.current);
    backPressTimer.current = setTimeout(() => {
      backPressedOnce.current = false;
    }, 2000); // Reset after 2 seconds
  }, [toast]);

  useEffect(() => {
    const onPopState = () => {
      // Only trigger on the main page
      if (pathname === '/') {
        handleBackPress();
      }
    };

    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('popstate', onPopState);
      if (backPressTimer.current) {
        clearTimeout(backPressTimer.current);
      }
    };
  }, [pathname, handleBackPress]);

  
  const wrappedHandleSaveGoal = async (goalData: Omit<Goal, 'id'>) => {
    setIsSaving(true);
    const isEditingFromSuggestion = goalToEdit?.id === 'suggestion';
    const success = await handleSaveGoal(goalData, isEditingFromSuggestion ? null : goalToEdit);
    if (success) {
      setShowSetup(false);
      setGoalToEdit(null);
    }
    setIsSaving(false);
  };
  
  const calculateStreak = useCallback((goalCheckIns: CheckIn[]): number => {
    if (!goalCheckIns || goalCheckIns.length === 0) return 0;
    const { differenceInCalendarDays, parseISO, isToday, isYesterday } = require('date-fns');
    const sortedCheckins = [...goalCheckIns].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const lastCheckinDate = parseISO(sortedCheckins[0].date);
    if (differenceInCalendarDays(new Date(), lastCheckinDate) > 1) return 0;
    
    let currentStreak = 0;
    if (isToday(lastCheckinDate) || isYesterday(lastCheckinDate)) {
        currentStreak = 1;
        for (let i = 1; i < sortedCheckins.length; i++) {
            const currentDate = parseISO(sortedCheckins[i - 1].date);
            const previousDate = parseISO(sortedCheckins[i].date);
            if (differenceInCalendarDays(currentDate, previousDate) === 1) {
                currentStreak++;
            } else {
                break;
            }
        }
    }
    return currentStreak;
  }, []);
  
  const handlePerformCheckIn = async (goalId: string) => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;

    const success = await handleCheckIn(goalId);
    
    if (success) {
        // We calculate the streak with a "fake" check-in to get the correct number for the motivation modal
        const newStreak = calculateStreak([ {date: new Date().toISOString(), type: 'regular' }, ...(checkIns[goalId] || [])]);

        setMotivationContext({
            goalTarget: goal.target,
            goalDescription: goal.currentMicroGoal,
            streak: newStreak
        });
        setShowMotivationModal(true);
    }
  };


  const handleStartSetup = () => {
    setGoalToEdit(null);
    setShowSetup(true);
  };
  const handleCancelSetup = () => {
    setShowSetup(false);
    setGoalToEdit(null);
  };
  const handleStartEdit = (goal: Goal) => {
    setGoalToEdit(goal);
    setShowSetup(true);
  };
  const handleSelectGoal = (id: string) => setSelectedGoalId(id);
  const handleBackToList = () => setSelectedGoalId(null);

  const handleCompleteOnboardingAndSetup = async () => {
    await handleOnboardingComplete();
    setShowSetup(true);
  };

  const selectedGoal = goals.find((g) => g.id === selectedGoalId);
  const todaysMood = moods[new Date().toISOString().split('T')[0]];
  const selectedGoalStreak = selectedGoal ? calculateStreak(checkIns[selectedGoal.id] || []) : 0;
  const streakForMotivation = selectedGoal ? calculateStreak([{date: new Date().toISOString(), type: 'regular' }, ...(checkIns[selectedGoal.id] || [])]) : 0;

  const renderContent = () => {
    if (isUserDataLoading) {
      return <SplashScreen />;
    }
     if (!hasAcceptedTerms) {
      return <TermsConsent onAccept={handleAcceptTerms} />;
    }
    if (!hasCompletedOnboarding) {
      return <OnboardingTour onComplete={handleCompleteOnboardingAndSetup} />;
    }
    if (showSetup || goalToEdit) {
      return (
        <GoalSetup
          onGoalSet={wrappedHandleSaveGoal}
          onCancel={handleCancelSetup}
          editingGoal={goalToEdit}
          isSaving={isSaving}
          isPremium={premiumStatus.active}
          goalCount={goals.filter(g => !g.completed).length}
        />
      );
    }
    if (selectedGoal) {
      return (
        <GoalDashboard
          goal={selectedGoal}
          checkIns={checkIns[selectedGoal.id] || []}
          streak={selectedGoalStreak}
          streakForMotivation={streakForMotivation}
          onCheckIn={() => handlePerformCheckIn(selectedGoal.id)}
          onSetNewMicroGoal={(newGoal) => handleSetNewMicroGoal(selectedGoal.id, newGoal)}
          onBack={handleBackToList}
          onDelete={() => handleDeleteGoal(selectedGoal.id)}
          onEdit={() => handleStartEdit(selectedGoal)}
          onCompleteGoal={handleCompleteGoal}
          todaysMood={todaysMood}
        />
      );
    }
    return (
      <GoalList
        goals={goals}
        onSelectGoal={handleSelectGoal}
        onAddNewGoal={handleStartSetup}
        todaysMood={todaysMood}
        onSetMood={handleSetMood}
        points={points}
        isPremium={premiumStatus.active}
        highestStreak={highestStreak}
        unlockedAchievements={achievements}
        allAchievements={ACHIEVEMENTS}
      />
    );
  };

  return (
    <>
      <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 font-body sm:p-6 md:p-8">
        <div className="w-full max-w-2xl">{renderContent()}</div>
        <div className="w-full max-w-2xl mt-8">
          <AdBanner isPremium={premiumStatus.active} />
        </div>
        <footer className="mt-8 text-center text-sm text-muted-foreground">
          <div className="flex justify-center items-center gap-4">
            <p>
              Feito com ❤️ para te ajudar a alcançar o impossível.
            </p>
            {user?.isAnonymous && (
                 <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive"><LogOut/></Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Você tem certeza que quer sair?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Por ser um usuário anônimo, ao sair, todos os seus dados (progresso, pontos, conquistas) serão <strong>perdidos para sempre</strong>. Para uma experiência completa, use o login com Google.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction onClick={signOutUser} className="bg-destructive hover:bg-destructive/80">Sair e Perder Tudo</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            )}
          </div>
          <div className="mt-2 flex justify-center items-center gap-x-4 gap-y-1 flex-wrap">
            <p>
              Um produto do <strong>Projeto Oitava Vida</strong>
            </p>
            <span className="hidden sm:inline">|</span>
            <Link href="/about" className="underline hover:text-primary">
              Nosso Manifesto
            </Link>
            <Link href="/terms" className="underline hover:text-primary">
              Termos de Uso
            </Link>
            <Link href="/privacy" className="underline hover:text-primary">
              Privacidade
            </Link>
             <Link href="/details" className="underline hover:text-primary">
              Mais...
            </Link>
          </div>
           <div className="mt-4 border-t pt-4 w-full max-w-2xl mx-auto space-y-2">
            <h4 className="font-semibold">Outros Produtos do Projeto</h4>
             <Button asChild variant="outline" size="sm" className="w-full max-w-md mx-auto">
                <a href="https://www.amazon.com/dp/B0CXR121M3" target="_blank" rel="noopener noreferrer">
                    Estamos saindo da escravidão? a Verdade Por Trás da Liberdade Financeira - Exclusivamente na Amazon
                </a>
            </Button>
          </div>
        </footer>
      </main>
      <MotivationModal
        isOpen={showMotivationModal}
        onClose={() => setShowMotivationModal(false)}
        goalTarget={motivationContext.goalTarget}
        goalDescription={motivationContext.goalDescription}
        currentStreak={motivationContext.streak}
    />
    </>
  );
}
