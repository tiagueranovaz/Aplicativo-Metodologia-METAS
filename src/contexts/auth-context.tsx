

'use client';

import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  useCallback,
  useMemo,
} from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signInAnonymously as firebaseSignInAnonymously,
  signOut,
  type User,
  reauthenticateWithPopup,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  deleteDoc,
  getDocs,
  serverTimestamp,
  Timestamp,
  writeBatch,
  query,
  orderBy,
  arrayUnion,
  runTransaction,
  FieldValue,
} from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { auth, db } from '@/lib/firebase';
import SplashScreen from '@/components/splash-screen';
import { ACHIEVEMENTS, getMotivationalToast, Goal, CheckIn, Coffee, PremiumStatus, FREE_GOAL_LIMIT, PREMIUM_CHALLENGE_DAYS, FREE_USER_COFFEES_AVAILABLE, PREMIUM_USER_COFFEES_AVAILABLE, JournalEntry, DailyBreadProgress, CourseProgress, ProductId, Progress, WeeklyBonus, DAILY_BONUS_POINTS, DevotionalKit, WEEKLY_DEVOTIONALS } from '@/lib/constants';
import { addDays, parseISO, getWeek, isToday, isYesterday, differenceInCalendarDays } from 'date-fns';
import { useTheme } from 'next-themes';
import { updateLeaderboardPoints, deleteUserAccount as deleteUserAccountAction, purchaseCoffeesWithPoints as purchaseCoffeesAction } from '@/app/user-actions';


type PushSubscriptionJSON = {
  endpoint: string;
  expirationTime?: number | null;
  keys: {
    p256dh: string;
    auth: string;
  };
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  goals: Goal[];
  checkIns: Record<string, CheckIn[]>;
  moods: Record<string, string>;
  points: number;
  premiumStatus: PremiumStatus;
  coffees: Coffee;
  hasCompletedOnboarding: boolean;
  isUserDataLoading: boolean;
  highestStreak: number;
  achievements: string[];
  purchasedProducts: ProductId[];
  weeklyDevotionalProgress: Record<string, { completedDays: number[] }>;
  journalEntries: JournalEntry[];
  pushSubscriptions: PushSubscriptionJSON[];
  nickname: string | null;
  setNickname: React.Dispatch<React.SetStateAction<string | null>>;
  isInLeaderboard: boolean;
  setIsInLeaderboard: React.Dispatch<React.SetStateAction<boolean>>;
  courseProgress: CourseProgress;
  faithCourseProgress: CourseProgress;
  detailsProtocolProgress: Progress;
  dailyBreadProgress: DailyBreadProgress;
  hasCompletedDetailsIntro: boolean;
  hasAcceptedTerms: boolean;
  weeklyBonus: WeeklyBonus | null;
  devotionalKits: DevotionalKit[];
  handleAcceptTerms: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInAnonymously: () => Promise<void>;
  signOutUser: () => Promise<void>;
  handleSaveGoal: (goalData: Omit<Goal, 'id'>, goalToEdit: Goal | null) => Promise<boolean>;
  handleCheckIn: (goalId: string) => Promise<boolean>;
  handleDailyBonusCheckIn: () => Promise<void>;
  handleDeleteGoal: (goalId: string) => Promise<void>;
  handleSetNewMicroGoal: (goalId: string, newMicroGoalText: string) => Promise<void>;
  handleSetMood: (mood: string) => Promise<void>;
  handleOnboardingComplete: () => Promise<void>;
  handleCompleteDetailsIntro: () => Promise<void>;
  handleUseCoffee: (goalId: string) => Promise<void>;
  handleCompleteGoal: (goalId: string) => Promise<void>;
  handleMarkWeeklyDayAsRead: (weekId: string, day: number) => Promise<void>;
  handleMarkVerseAsRead: (verseId: number) => Promise<void>;
  handleSaveJournalEntry: (content: string) => Promise<boolean>;
  handleSavePushSubscription: (subscription: PushSubscriptionJSON) => Promise<boolean>;
  handleDeletePushSubscription: (endpoint: string) => Promise<boolean>;
  handleCompleteCourseStep: (stepId: string) => Promise<void>;
  handleCompleteFaithCourseStep: (stepId: string) => Promise<void>;
  handleCompleteDetailsLesson: (lessonId: string, achievementId: string) => Promise<void>;
  handlePurchaseWithPoints: (productId: ProductId, requiredPoints: number) => Promise<{success: boolean; message: string;}>;
  handleDeleteAccount: () => Promise<{success: boolean, message: string}>;
  handlePurchaseCoffeesWithPoints: (amount: 1 | 10, cost: number) => Promise<{ success: boolean; message: string; }>;
};

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const { setTheme } = useTheme();

  // User-specific data states
  const [isUserDataLoading, setIsUserDataLoading] = useState(true);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [checkIns, setCheckIns] = useState<Record<string, CheckIn[]>>({});
  const [moods, setMoods] = useState<Record<string, string>>({});
  const [points, setPoints] = useState<number>(0);
  const [achievements, setAchievements] = useState<string[]>([]);
  // All users are now considered "premium"
  const [premiumStatus, setPremiumStatus] = useState<PremiumStatus>({ active: true, expires: null, plan: 'Gratuito' });
  const [coffees, setCoffees] = useState<Coffee>({ available: 0, used: 0 });
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(true);
  const [hasCompletedDetailsIntro, setHasCompletedDetailsIntro] = useState(true);
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(true);
  const [purchasedProducts, setPurchasedProducts] = useState<ProductId[]>([]);
  const [weeklyDevotionalProgress, setWeeklyDevotionalProgress] = useState<Record<string, { completedDays: number[] }>>({});
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [pushSubscriptions, setPushSubscriptions] = useState<PushSubscriptionJSON[]>([]);
  const [nickname, setNickname] = useState<string | null>(null);
  const [courseProgress, setCourseProgress] = useState<CourseProgress>({ completedSteps: [] });
  const [faithCourseProgress, setFaithCourseProgress] = useState<CourseProgress>({ completedSteps: [] });
  const [detailsProtocolProgress, setDetailsProtocolProgress] = useState<Progress>({ completedLessons: [] });
  const [dailyBreadProgress, setDailyBreadProgress] = useState<DailyBreadProgress>({ readVerses: [] });
  const [weeklyBonus, setWeeklyBonus] = useState<WeeklyBonus | null>(null);
  const [isInLeaderboard, setIsInLeaderboard] = useState(false);
  const [devotionalKits, setDevotionalKits] = useState<DevotionalKit[]>([]);


  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);
  
  // Route protection
  useEffect(() => {
    const isAuthPage = pathname === '/login';
    if (!loading && !user && !isAuthPage) {
      router.push('/login');
    }
    if (!loading && user && isAuthPage) {
      router.push('/');
    }
  }, [user, loading, pathname, router]);

  // Data fetching logic
  const fetchData = useCallback(async (currentUser: User) => {
    setIsUserDataLoading(true);
    try {
      const userDocRef = doc(db, 'users', currentUser.uid);
      let userDocSnap = await getDoc(userDocRef);

      if (userDocSnap.exists()) {
        const userData = userDocSnap.data();
        
        setPoints(userData.points || 0);
        setNickname(userData.nickname || null);
        setAchievements(userData.achievements || []);
        setMoods(userData.moods || {});
        setHasCompletedOnboarding(userData.onboardingComplete === true);
        setHasCompletedDetailsIntro(userData.hasCompletedDetailsIntro === true);
        setHasAcceptedTerms(userData.hasAcceptedTerms === true);
        setCourseProgress(userData.courseProgress || { completedSteps: [] });
        setFaithCourseProgress(userData.faithCourseProgress || { completedSteps: [] });
        setDetailsProtocolProgress(userData.detailsProtocolProgress || { completedLessons: [] });
        setDailyBreadProgress(userData.dailyBreadProgress || { readVerses: [] });
        setWeeklyBonus(userData.weeklyBonus || null);
        setIsInLeaderboard(userData.isInLeaderboard === true);
        // All content is now free, so we can grant access by default or based on points logic only.
        // We'll consider all products "purchased" for simplicity of access.
        setPurchasedProducts(['course_meta', 'course_faith', 'protocol_details', 'devotional_52_weeks']);
        
        // Premium status is always active
        setPremiumStatus({ active: true, expires: null, plan: 'Gratuito' });

        if (userData.coffees) {
            setCoffees(userData.coffees);
        } else {
            // New users start with a generous amount of coffees
            const initialCoffees = { available: 10, used: 0 };
            await updateDoc(userDocRef, { coffees: initialCoffees });
            setCoffees(initialCoffees);
        }
        
        setWeeklyDevotionalProgress(userData.weeklyDevotionalProgress || {});
        
        const kits: DevotionalKit[] = WEEKLY_DEVOTIONALS.map(week => ({
            id: week.id,
            name: week.title,
            description: week.subtitle,
            weeks: [week]
        }));
        setDevotionalKits(kits);

        const goalsColRef = collection(userDocRef, 'goals');
        const goalsSnap = await getDocs(query(goalsColRef, orderBy('createdAt', 'desc')));
        const fetchedGoals: Goal[] = [];
        const fetchedCheckIns: Record<string, CheckIn[]> = {};

        for (const goalDoc of goalsSnap.docs) {
          const goalData = goalDoc.data();
          if (!goalData.microGoalType) {
            goalData.microGoalType = 'single';
            goalData.currentMicroGoal = goalData.microGoal || '';
          }
          const goalId = goalDoc.id;
          fetchedGoals.push({ id: goalId, ...goalData } as Goal);

          const checkInsColRef = collection(goalDoc.ref, 'checkIns');
          const checkInsSnap = await getDocs(checkInsColRef);
          const goalCheckIns: CheckIn[] = checkInsSnap.docs.map((ciDoc) => ({
              date: (ciDoc.data().date as Timestamp).toDate().toISOString(),
              type: ciDoc.data().type,
          })).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
          fetchedCheckIns[goalId] = goalCheckIns;
        }
        setGoals(fetchedGoals);
        setCheckIns(fetchedCheckIns);
        
        const journalColRef = collection(userDocRef, 'journalEntries');
        const journalQuery = query(journalColRef, orderBy('date', 'desc'));
        const journalSnap = await getDocs(journalQuery);
        const fetchedJournalEntries: JournalEntry[] = journalSnap.docs.map(entryDoc => ({ 
            id: entryDoc.id, 
            ...entryDoc.data() 
        } as JournalEntry));
        setJournalEntries(fetchedJournalEntries);

        const pushSubColRef = collection(userDocRef, 'pushSubscriptions');
        const pushSubSnap = await getDocs(pushSubColRef);
        const fetchedSubs = pushSubSnap.docs.map(doc => ({ ...doc.data() } as PushSubscriptionJSON));
        setPushSubscriptions(fetchedSubs);

      } else {
        const batch = writeBatch(db);
        const initialCoffees = { available: 10, used: 0 };
        const newUserDoc = {
          createdAt: serverTimestamp(),
          email: currentUser.email,
          onboardingComplete: false,
          hasCompletedDetailsIntro: false,
          hasAcceptedTerms: false,
          points: 0,
          nickname: null,
          achievements: [],
          moods: {},
          premium: { active: true, expires: null, plan: 'Gratuito' }, // Free by default
          coffees: initialCoffees,
          purchasedProducts: ['course_meta', 'course_faith', 'protocol_details', 'devotional_52_weeks'],
          weeklyDevotionalProgress: {},
          courseProgress: { completedSteps: [] },
          faithCourseProgress: { completedSteps: [] },
          detailsProtocolProgress: { completedLessons: [] },
          dailyBreadProgress: { readVerses: [] },
          weeklyBonus: null,
          isInLeaderboard: false,
        };
        batch.set(userDocRef, newUserDoc);
        await batch.commit();
        setHasCompletedOnboarding(false);
        setHasCompletedDetailsIntro(false);
        setHasAcceptedTerms(false);
        setCoffees(initialCoffees);
        setNickname(null);
        setPurchasedProducts(['course_meta', 'course_faith', 'protocol_details', 'devotional_52_weeks']);
        setCourseProgress({ completedSteps: [] });
        setFaithCourseProgress({ completedSteps: [] });
        setDetailsProtocolProgress({ completedLessons: [] });
        setDailyBreadProgress({ readVerses: [] });
        setWeeklyBonus(null);
        setIsInLeaderboard(false);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      toast({ variant: 'destructive', title: 'Erro ao carregar dados.', description: 'Tente recarregar a página.' });
    } finally {
      setIsUserDataLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (user) {
      fetchData(user);
    } else {
      // Reset state on logout
      setIsUserDataLoading(false);
      setGoals([]);
      setCheckIns({});
      setMoods({});
      setPoints(0);
      setAchievements([]);
      setPremiumStatus({ active: true, expires: null, plan: 'Gratuito' });
      setCoffees({ available: 0, used: 0 });
      setHasCompletedOnboarding(true);
      setHasCompletedDetailsIntro(true);
      setHasAcceptedTerms(true);
      setPurchasedProducts([]);
      setWeeklyDevotionalProgress({});
      setJournalEntries([]);
      setPushSubscriptions([]);
      setNickname(null);
      setCourseProgress({ completedSteps: [] });
      setFaithCourseProgress({ completedSteps: [] });
      setDetailsProtocolProgress({ completedLessons: [] });
      setDailyBreadProgress({ readVerses: [] });
      setWeeklyBonus(null);
      setIsInLeaderboard(false);
    }
  }, [user, fetchData]);
  
  const updateLeaderboard = useCallback(async (userId: string | null, userNickname: string | null, newPoints: number) => {
    if (!userId || !userNickname || !isInLeaderboard) return;
    updateLeaderboardPoints(userId, userNickname, newPoints).catch(e => console.warn("Failed to update leaderboard:", e));
  }, [isInLeaderboard]);

  const calculateStreak = useCallback((goalCheckIns: CheckIn[]): number => {
    if (!goalCheckIns || goalCheckIns.length === 0) return 0;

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

  const highestStreak = useMemo(() => {
    if (goals.length === 0) return 0;
    const streaks = goals.map(goal => calculateStreak(checkIns[goal.id] || []));
    return Math.max(0, ...streaks);
  }, [goals, checkIns, calculateStreak]);

  const handleSaveGoal = async (goalData: Omit<Goal, 'id'>, goalToEdit: Goal | null): Promise<boolean> => {
    if (!user) return false;

    try {
      const userDocRef = doc(db, 'users', user.uid);
      if (goalToEdit) {
        const goalDocRef = doc(userDocRef, 'goals', goalToEdit.id);
        const updatedGoalData: Partial<Goal> = {
          currentMicroGoal: goalData.currentMicroGoal,
        };
        if (goalData.goalType === 'target') {
          updatedGoalData.incrementValue = goalData.incrementValue;
        }

        await updateDoc(goalDocRef, updatedGoalData as any);
        setGoals(prev => prev.map(g => (g.id === goalToEdit.id ? { ...g, ...updatedGoalData } : g)));
        toast({ title: 'Meta Atualizada!', description: 'Suas alterações foram salvas.' });
        return true;
      } else {
        const newGoalDataObject: any = { ...goalData, completed: false };
        if (goalData.goalType === 'target') {
          newGoalDataObject.currentProgress = 0;
        }

        const goalsColRef = collection(userDocRef, 'goals');
        const newGoalRef = await addDoc(goalsColRef, newGoalDataObject);
        
        const newGoal: Goal = { ...newGoalDataObject, id: newGoalRef.id };
        
        setGoals((prev) => [newGoal, ...prev].sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
        setCheckIns((prev) => ({ ...prev, [newGoal.id]: [] }));
        toast(getMotivationalToast('new_goal'));
        return true;
      }
    } catch (error: any) {
        console.error('Error saving goal:', error);
        const description = error.code === 'permission-denied'
          ? 'Erro de permissão. Verifique suas regras de segurança do Firestore.'
          : 'Não foi possível salvar a meta. Tente novamente.';
        toast({ variant: 'destructive', title: 'Erro ao salvar meta', description });
        return false;
    }
  };
  
  const handleDailyBonusCheckIn = async () => {
    if (!user) return;
    
    const today = new Date();
    if (weeklyBonus && isToday(parseISO(weeklyBonus.lastCheckIn))) {
      toast({ title: 'Check-in Diário já realizado!', description: 'Você já ganhou seus pontos de bônus hoje. Volte amanhã!' });
      return;
    }

    try {
      let bonusPoints = 0;
      let newWeeklyBonus: WeeklyBonus;
      const todayDayIndex = today.getDay();
      
      const isNewWeek = !weeklyBonus || getWeek(today, { weekStartsOn: 0 }) !== getWeek(parseISO(weeklyBonus.lastCheckIn), { weekStartsOn: 0 });

      if (isNewWeek || !weeklyBonus || !isYesterday(parseISO(weeklyBonus!.lastCheckIn))) {
        bonusPoints = DAILY_BONUS_POINTS[0];
        newWeeklyBonus = { consecutiveDays: 1, lastCheckIn: today.toISOString(), completedDays: [todayDayIndex] };
      } else {
        const consecutiveDays = weeklyBonus.consecutiveDays + 1;
        bonusPoints = DAILY_BONUS_POINTS[Math.min(consecutiveDays - 1, 6)];
        const completedDays = [...weeklyBonus.completedDays, todayDayIndex];
        newWeeklyBonus = { ...weeklyBonus, consecutiveDays, lastCheckIn: today.toISOString(), completedDays };
      }
      
      const newTotalPoints = points + bonusPoints;
      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, { weeklyBonus: newWeeklyBonus, points: newTotalPoints });
      
      setWeeklyBonus(newWeeklyBonus);
      setPoints(newTotalPoints);
      if (isInLeaderboard) {
        updateLeaderboard(user.uid, nickname, newTotalPoints);
      }
      
      toast({ title: 'Check-in Diário Realizado!', description: `Você ganhou ${bonusPoints} pontos de bônus! Continue assim.` });

    } catch (error) {
       console.error('Error on daily bonus check-in:', error);
       toast({ variant: 'destructive', title: 'Erro no Check-in', description: 'Não foi possível registrar seu check-in diário.' });
    }
  };

  const handleCheckIn = async (goalId: string): Promise<boolean> => {
    if (!user) return false;
  
    const goal = goals.find((g) => g.id === goalId);
    if (!goal || goal.completed) {
      toast({
        title: 'Meta já concluída!',
        description: 'Você não pode fazer check-in em uma meta que já terminou.',
      });
      return false;
    }
  
    const goalDocRef = doc(db, 'users', user.uid, 'goals', goalId);
    const userDocRef = doc(db, 'users', user.uid);
  
    try {
      const batch = writeBatch(db);
      
      // 1. Prepare all local state changes first
      const newCheckIn: CheckIn = { date: new Date().toISOString(), type: 'regular' };
      const updatedCheckInsForGoal = [newCheckIn, ...(checkIns[goalId] || [])];
      
      let newPoints = points + 10;
      const newStreak = calculateStreak(updatedCheckInsForGoal);
      
      const newlyUnlockedAchievements = ACHIEVEMENTS.filter(
        (ach) =>
          ach.requirement &&
          ach.requirement <= newStreak &&
          !achievements.includes(ach.id) &&
          ach.id.startsWith('streak_')
      );
  
      let finalAchievements = [...achievements];
      if (newlyUnlockedAchievements.length > 0) {
        finalAchievements = [...achievements, ...newlyUnlockedAchievements.map((ach) => ach.id)];
        newlyUnlockedAchievements.forEach((ach) => toast(getMotivationalToast('streak', ach.id)));
      }
      
      const finalGoal = { ...goal };
      let isCompleted = false;

      if (finalGoal.goalType === 'target' && typeof finalGoal.incrementValue === 'number') {
        finalGoal.currentProgress = (finalGoal.currentProgress || 0) + finalGoal.incrementValue;
        if (finalGoal.currentProgress >= (finalGoal.targetValue || Infinity)) {
          isCompleted = true;
        }
      } else if (finalGoal.goalType === 'time') {
        if (updatedCheckInsForGoal.length >= (finalGoal.durationDays || Infinity)) {
          isCompleted = true;
        }
      }
  
      if (isCompleted) {
        finalGoal.completed = true;
        newPoints += 50; // Bonus for completion
        toast(getMotivationalToast('goal_completed'));
      }
      
      // 2. Schedule Firestore writes in a batch
      batch.set(doc(collection(goalDocRef, 'checkIns')), { date: serverTimestamp(), type: 'regular' });
      batch.update(userDocRef, { points: newPoints, achievements: finalAchievements });
      batch.update(goalDocRef, { 
        currentProgress: finalGoal.currentProgress,
        completed: finalGoal.completed 
      });
  
      await batch.commit();

      // 3. Update local state with the prepared values
      setPoints(newPoints);
      setAchievements(finalAchievements);
      setCheckIns(prev => ({ ...prev, [goalId]: updatedCheckInsForGoal }));
      setGoals(prevGoals => prevGoals.map(g => (g.id === goalId ? finalGoal : g)));
  
      return true;
    } catch (error) {
      console.error('Error on check-in:', error);
      toast({
        variant: 'destructive',
        title: 'Erro no Check-in',
        description: 'Não foi possível registrar seu progresso.',
      });
      return false;
    }
  };

  const handleCompleteGoal = async (goalId: string) => {
    if (!user) return;
    const goal = goals.find(g => g.id === goalId);
    if (!goal || goal.completed) return;

    const goalDocRef = doc(db, 'users', user.uid, 'goals', goalId);
    const userDocRef = doc(db, 'users', user.uid);
    const newPoints = points + 50; // Completion bonus

    try {
      const batch = writeBatch(db);
      batch.update(goalDocRef, { completed: true });
      batch.update(userDocRef, { points: newPoints });
      await batch.commit();
      
      if (isInLeaderboard) {
        updateLeaderboard(user.uid, nickname, newPoints);
      }
      setGoals(prev => prev.map(g => g.id === goalId ? { ...g, completed: true } as Goal : g));
      setPoints(newPoints);
      toast(getMotivationalToast('goal_completed'));
    } catch (error) {
      console.error('Error completing goal:', error);
      toast({ variant: 'destructive', title: 'Erro ao Concluir', description: 'Não foi possível concluir a meta.' });
    }
  };

  const handleDeleteGoal = async (goalId: string) => {
    if (!user) return;
    
    const pointsToDeduct = (checkIns[goalId] || []).filter(ci => ci.type === 'regular').length * 10;
    const newPoints = Math.max(0, points - pointsToDeduct);
    const userDocRef = doc(db, 'users', user.uid);
    const goalDocRef = doc(userDocRef, 'goals', goalId);
    try {
      await updateDoc(userDocRef, { points: newPoints });
      if (isInLeaderboard) {
        updateLeaderboard(user.uid, nickname, newPoints);
      }
      await deleteDoc(goalDocRef);
      setPoints(newPoints);
      setGoals((prev) => prev.filter((g) => g.id !== goalId));
      setCheckIns((prev) => { const newCheckIns = { ...prev }; delete newCheckIns[goalId]; return newCheckIns; });
      toast({ title: 'Meta Deletada', description: `Sua meta e ${pointsToDeduct} pontos foram removidos.` });
    } catch (error) {
      console.error('Error deleting goal:', error);
      toast({ variant: 'destructive', title: 'Erro ao Deletar', description: 'Não foi possível deletar sua meta.' });
    }
  };

  const handleSetNewMicroGoal = async (goalId: string, newMicroGoalText: string) => {
    if (!user) return;
    const goalDocRef = doc(db, 'users', user.uid, 'goals', goalId);
    try {
      await updateDoc(goalDocRef, { currentMicroGoal: newMicroGoalText });
      setGoals((prev) => prev.map((g) => (g.id === goalId ? { ...g, currentMicroGoal: newMicroGoalText } : g)));
      toast(getMotivationalToast('micro_goal_set'));
    } catch (error) {
      console.error('Error setting new micro goal:', error);
      toast({ variant: 'destructive', title: 'Erro ao Salvar', description: 'Não foi possível salvar a nova micro meta.' });
    }
  };
  
  const handleSetMood = async (mood: string) => {
    if (!user) return;
    const todayISO = new Date().toISOString().split('T')[0];
    const updatedMoods = { ...moods, [todayISO]: mood };
    setMoods(updatedMoods);
    try {
      await updateDoc(doc(db, 'users', user.uid), { moods: updatedMoods });
    } catch (error) {
      console.error('Error setting mood:', error);
      toast({ variant: 'destructive', title: 'Erro ao Salvar Ânimo', description: 'Não foi possível salvar seu ânimo.' });
    }
  };

  const handleOnboardingComplete = async () => {
    if (!user) return;
    setHasCompletedOnboarding(true);
    try {
        await updateDoc(doc(db, 'users', user.uid), { onboardingComplete: true });
    } catch (error) {
       console.error('Error completing onboarding:', error);
    }
  };

  const handleCompleteDetailsIntro = async () => {
    if (!user) return;
    setHasCompletedDetailsIntro(true);
    try {
        await updateDoc(doc(db, 'users', user.uid), { hasCompletedDetailsIntro: true });
    } catch (error) {
       console.error('Error completing details intro:', error);
    }
  };
  
   const handleAcceptTerms = async () => {
    if (!user) return;
    setHasAcceptedTerms(true);
    try {
        await updateDoc(doc(db, 'users', user.uid), { hasAcceptedTerms: true });
    } catch (error) {
       console.error('Error accepting terms:', error);
       toast({ variant: 'destructive', title: 'Erro ao Salvar', description: 'Não foi possível salvar sua preferência.' });
    }
  };
  
  const handleUseCoffee = async (goalId: string) => {
      if (!user || coffees.available <= 0) {
        if (coffees.available <= 0) {
           toast({
                variant: "destructive",
                title: "Sem cafés!",
                description: "Você não tem cafés disponíveis. Compre mais na loja com seus Pontos M.E.T.A.S.",
            });
        }
        return;
      }

      const goalCheckIns = checkIns[goalId] || [];
      if (calculateStreak(goalCheckIns) > 0 && goalCheckIns.length > 0) {
         const lastCheckinDate = parseISO(goalCheckIns[0].date);
         if (isToday(lastCheckinDate)) {
             toast({
                variant: "destructive",
                title: "Check-in de hoje já feito",
                description: "Você não pode usar um café no mesmo dia de um check-in normal.",
            });
            return;
         }
      }
      
      const newCoffeeCheckIn: CheckIn = { date: new Date().toISOString(), type: 'coffee' };
      
      const goalDocRef = doc(db, 'users', user.uid, 'goals', goalId);
      const checkInColRef = collection(goalDocRef, 'checkIns');
      
      const newCoffeesState: Coffee = { available: coffees.available - 1, used: coffees.used + 1 };
      let newAchievements = [...achievements];
      if (!achievements.includes('coffee_saver')) {
          newAchievements.push('coffee_saver');
          toast(getMotivationalToast('streak', 'coffee_saver'));
      }
      
      try {
        const userDocRef = doc(db, 'users', user.uid);
        await addDoc(checkInColRef, { date: serverTimestamp(), type: 'coffee' });
        await updateDoc(userDocRef, { coffees: newCoffeesState, achievements: newAchievements });

        const updatedCheckIns = { ...checkIns, [goalId]: [newCoffeeCheckIn, ...goalCheckIns].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()) };
        setCheckIns(updatedCheckIns);
        setCoffees(newCoffeesState);
        setAchievements(newAchievements);
        toast(getMotivationalToast('used_coffee'));
        await fetchData(user);
      } catch (error) {
        console.error('Error using coffee:', error);
        toast({ variant: 'destructive', title: 'Erro ao usar café', description: 'Não foi possível salvar sua sequência.' });
      }
  };

  const handleMarkWeeklyDayAsRead = async (weekId: string, day: number) => {
    if (!user) return;
    const currentProgressForWeek = weeklyDevotionalProgress[weekId] || { completedDays: [] };
    if (currentProgressForWeek.completedDays.includes(day)) return;

    const newCompletedDays = [...currentProgressForWeek.completedDays, day];
    const newProgress = { 
        ...weeklyDevotionalProgress, 
        [weekId]: { completedDays: newCompletedDays } 
    };
    
    let newPoints = points + 5;

    if (newCompletedDays.length === 7) {
      newPoints += 20;
      toast({ title: 'Semana Concluída!', description: 'Parabéns por completar a jornada desta semana! +20 pontos de bônus.' });
    } else {
      toast({ description: 'Leitura concluída! +5 pontos para você.' });
    }

    try {
        const userDocRef = doc(db, 'users', user.uid);
        await updateDoc(userDocRef, {
            weeklyDevotionalProgress: newProgress,
            points: newPoints
        });
        if (isInLeaderboard) {
            updateLeaderboard(user.uid, nickname, newPoints);
        }
        setWeeklyDevotionalProgress(newProgress);
        setPoints(newPoints);
    } catch (error) {
        console.error('Error marking weekly devotional as read:', error);
        toast({ variant: 'destructive', title: 'Erro', description: 'Não foi possível salvar seu progresso.' });
    }
  };
  
  const handleMarkVerseAsRead = async (verseId: number) => {
    if (!user) return;
    const currentProgress = dailyBreadProgress || { readVerses: [] };
    if (currentProgress.readVerses.includes(verseId)) return;

    const newReadVerses = [...currentProgress.readVerses, verseId];
    const newProgress = { ...currentProgress, readVerses: newReadVerses };
    let newPoints = points + 1;
    let newAchievements = [...achievements];

    if (newReadVerses.length === 100 && !achievements.includes('pao_diario_completo')) {
        newPoints += 100;
        newAchievements.push('pao_diario_completo');
        toast({ title: 'Jornada Concluída!', description: 'Parabéns! Você leu os 100 versículos e ganhou 100 pontos de bônus e um novo selo!' });
    }

    try {
      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, {
        dailyBreadProgress: newProgress,
        points: newPoints,
        achievements: newAchievements,
      });

      setDailyBreadProgress(newProgress);
      setPoints(newPoints);
      setAchievements(newAchievements);

      if (isInLeaderboard) {
        updateLeaderboard(user.uid, nickname, newPoints);
      }
      toast({ description: "Pão diário lido! +1 ponto." });
    } catch (error) {
      console.error('Error marking verse as read:', error);
      toast({ variant: 'destructive', title: 'Erro', description: 'Não foi possível salvar seu progresso.' });
    }
  };

  const handleSaveJournalEntry = async (content: string): Promise<boolean> => {
    if (!user) return false;
    const todayISO = new Date().toISOString().split('T')[0];
    const entryDocRef = doc(db, 'users', user.uid, 'journalEntries', todayISO);

    try {
        await setDoc(entryDocRef, { date: todayISO, content });
        setJournalEntries(prev => {
            const existingEntryIndex = prev.findIndex(e => e.id === todayISO);
            const newEntry: JournalEntry = { id: todayISO, date: todayISO, content };
            
            let updatedEntries;
            if (existingEntryIndex > -1) {
                updatedEntries = [...prev];
                updatedEntries[existingEntryIndex] = newEntry;
            } else {
                updatedEntries = [newEntry, ...prev];
            }
            return updatedEntries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        });
        toast({ title: "Diário Salvo!", description: "Sua reflexão de hoje foi registrada." });
        return true;
    } catch (error) {
        console.error("Error saving journal entry:", error);
        toast({ variant: 'destructive', title: 'Erro ao Salvar', description: 'Não foi possível salvar sua reflexão.' });
        return false;
    }
  };

  const handleSavePushSubscription = async (subscription: PushSubscriptionJSON): Promise<boolean> => {
    if (!user) return false;
    
    const docId = subscription.endpoint.slice(-20);

    const existingSub = pushSubscriptions.find(sub => sub.endpoint === subscription.endpoint);
    if (existingSub) {
      return true;
    }

    try {
      const pushSubColRef = collection(db, 'users', user.uid, 'pushSubscriptions');
      await setDoc(doc(pushSubColRef, docId), subscription);
      setPushSubscriptions(prev => [...prev, subscription]);
      toast({ title: 'Notificações Ativadas!', description: 'Você receberá lembretes para manter o foco.' });
      return true;
    } catch (error) {
      console.error('Error saving push subscription:', error);
      toast({ variant: 'destructive', title: 'Erro', description: 'Não foi possível salvar a inscrição para notificações.' });
      return false;
    }
  };
  
  const handleDeletePushSubscription = async (endpoint: string): Promise<boolean> => {
    if (!user) return false;
    const docId = endpoint.slice(-20);
    
    try {
      const subDocRef = doc(db, 'users', user.uid, 'pushSubscriptions', docId);
      await deleteDoc(subDocRef);
      setPushSubscriptions(prev => prev.filter(sub => sub.endpoint !== endpoint));
      toast({ title: 'Notificações Desativadas.' });
      return true;
    } catch (error) {
      console.error('Error deleting push subscription:', error);
      toast({ variant: 'destructive', title: 'Erro', description: 'Não foi possível remover a inscrição para notificações.' });
      return false;
    }
  };

  const handleCompleteCourseStep = async (stepId: string) => {
    if (!user) return;
    const newCompletedSteps = [...courseProgress.completedSteps, stepId];
    const newProgress = { completedSteps: newCompletedSteps };
    
    try {
      await updateDoc(doc(db, 'users', user.uid), { courseProgress: newProgress });
      setCourseProgress(newProgress);
      toast({ title: 'Etapa Concluída!', description: 'Você desbloqueou o próximo passo.' });
    } catch (error) {
      console.error('Error completing course step:', error);
      toast({ variant: 'destructive', title: 'Erro ao Salvar Progresso', description: 'Não foi possível salvar seu progresso no curso.' });
    }
  };
  
  const handleCompleteFaithCourseStep = async (stepId: string) => {
    if (!user) return;
    const newCompletedSteps = [...faithCourseProgress.completedSteps, stepId];
    const newProgress = { completedSteps: newCompletedSteps };
    
    try {
      await updateDoc(doc(db, 'users', user.uid), { faithCourseProgress: newProgress });
      setFaithCourseProgress(newProgress);
      toast({ title: 'Etapa Concluída!', description: 'Você aprofundou seu conhecimento e desbloqueou o próximo passo.' });
    } catch (error) {
      console.error('Error completing faith course step:', error);
      toast({ variant: 'destructive', title: 'Erro ao Salvar Progresso', description: 'Não foi possível salvar seu progresso no curso.' });
    }
  };

  const handleCompleteDetailsLesson = async (lessonId: string, achievementId: string) => {
    if (!user) return;
    const newCompletedLessons = [...detailsProtocolProgress.completedLessons, lessonId];
    const newProgress = { completedLessons: newCompletedLessons };
    
    const allAchievements = [...achievements];
    if (!allAchievements.includes(achievementId)) {
        allAchievements.push(achievementId);
    }
    if (newCompletedLessons.length === 12 && !allAchievements.includes('details_investor')) {
        allAchievements.push('details_investor');
    }
    
    const newPoints = points + 100;
    
    try {
      const batch = writeBatch(db);
      const userDocRef = doc(db, 'users', user.uid);
      batch.update(userDocRef, { 
        detailsProtocolProgress: newProgress,
        points: newPoints,
        achievements: allAchievements,
      });
      await batch.commit();

      setDetailsProtocolProgress(newProgress);
      setPoints(newPoints);
      setAchievements(allAchievements);

      if (isInLeaderboard) {
        updateLeaderboard(user.uid, nickname, newPoints);
      }
      
      toast({ title: 'Lição Concluída!', description: 'Você ganhou 100 pontos e um novo selo!' });
    } catch (error) {
      console.error('Error completing details lesson:', error);
      toast({ variant: 'destructive', title: 'Erro ao Salvar Progresso', description: 'Não foi possível salvar seu progresso na lição.' });
    }
  };

  const handlePurchaseWithPoints = async (productId: ProductId, requiredPoints: number): Promise<{success: boolean, message: string}> => {
    if (!user) return { success: false, message: "Usuário não autenticado." };
    if (points < requiredPoints) return { success: false, message: "Pontos insuficientes." };
    if (purchasedProducts.includes(productId)) return { success: false, message: "Você já possui este item." };

    const userDocRef = doc(db, 'users', user.uid);
    try {
        await runTransaction(db, async (transaction) => {
            const userDoc = await transaction.get(userDocRef);
            if (!userDoc.exists()) {
                throw new Error("Usuário não encontrado.");
            }
            const currentPoints = userDoc.data().points || 0;
            if (currentPoints < requiredPoints) {
                throw new Error("Pontos insuficientes.");
            }
            transaction.update(userDocRef, {
                points: currentPoints - requiredPoints,
                purchasedProducts: arrayUnion(productId)
            });
        });

        const newPoints = points - requiredPoints;
        setPoints(newPoints);
        setPurchasedProducts(prev => [...prev, productId]);
        if(isInLeaderboard) {
            updateLeaderboard(user.uid, nickname, newPoints);
        }
        return { success: true, message: "Compra efetuada com sucesso!" };
    } catch(error: any) {
        console.error("Error purchasing with points: ", error);
        return { success: false, message: error.message || "Ocorreu um erro durante a compra." };
    }
  };

  const handlePurchaseCoffeesWithPoints = async (amount: 1 | 10, cost: number): Promise<{ success: boolean; message: string; }> => {
    if (!user) return { success: false, message: "Usuário não autenticado." };
    if (points < cost) return { success: false, message: "Pontos insuficientes." };
    
    const result = await purchaseCoffeesAction(user.uid, amount, cost);

    if (result.success) {
      setPoints(prev => prev - cost);
      setCoffees(prev => ({ ...prev, available: prev.available + amount }));
      if (isInLeaderboard) {
          updateLeaderboard(user.uid, nickname, points - cost);
      }
    }
    
    return result;
  };

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };
  
  const signInAnonymously = async () => {
    await firebaseSignInAnonymously(auth);
  };
  
  const signOutUser = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const handleDeleteAccount = async (): Promise<{success: boolean, message: string}> => {
    if (!user) {
        return { success: false, message: 'Nenhum usuário logado.' };
    }
    
    try {
      if(user.providerData[0]?.providerId === 'google.com') {
        const provider = new GoogleAuthProvider();
        await reauthenticateWithPopup(user, provider);
      }
      
      const result = await deleteUserAccountAction(user.uid);

      if (result.success) {
        toast({ title: "Conta Excluída", description: "Sua conta e todos os dados foram removidos permanentemente." });
      } else {
        toast({ variant: 'destructive', title: "Erro ao Excluir Conta", description: result.message });
      }
      return result;

    } catch (error: any) {
       console.error("Error during account deletion process:", error);
       let message = error.message || 'Não foi possível excluir a conta.';
       if(error.code === 'auth/requires-recent-login') {
            message = 'Esta é uma operação sensível. Por favor, faça login novamente antes de excluir sua conta.'
       } else if (error.code === 'auth/popup-closed-by-user') {
            message = 'A janela de autenticação foi fechada. A exclusão foi cancelada.';
       }
       toast({ variant: 'destructive', title: "Erro de Exclusão", description: message });
       return { success: false, message };
    }
  };

  if (loading) {
    return <SplashScreen />;
  }

  const value = {
    user,
    loading,
    goals,
    checkIns,
    moods,
    points,
    achievements,
    premiumStatus,
    coffees,
    hasCompletedOnboarding,
    isUserDataLoading,
    highestStreak,
    purchasedProducts,
    weeklyDevotionalProgress,
    journalEntries,
    pushSubscriptions,
    nickname,
    setNickname,
    isInLeaderboard,
    setIsInLeaderboard,
    courseProgress,
    faithCourseProgress,
    detailsProtocolProgress,
    dailyBreadProgress,
    hasCompletedDetailsIntro,
    hasAcceptedTerms,
    weeklyBonus,
    devotionalKits,
    handleAcceptTerms,
    signInWithGoogle,
    signInAnonymously,
    signOutUser,
    handleSaveGoal,
    handleCheckIn,
    handleDailyBonusCheckIn,
    handleDeleteGoal,
    handleSetNewMicroGoal,
    handleSetMood,
    handleOnboardingComplete,
    handleCompleteDetailsIntro,
    handleUseCoffee,
    handleCompleteGoal,
    handleMarkWeeklyDayAsRead,
    handleMarkVerseAsRead,
    handleSaveJournalEntry,
    handleSavePushSubscription,
    handleDeletePushSubscription,
    handleCompleteCourseStep,
    handleCompleteFaithCourseStep,
    handleCompleteDetailsLesson,
    handlePurchaseWithPoints,
    handleDeleteAccount,
    handlePurchaseCoffeesWithPoints,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
