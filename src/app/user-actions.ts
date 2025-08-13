
'use server';

import { getAdminDb } from '@/lib/firebase-admin';
import { type LeaderboardEntry, DIVISIONS, getDivisionByPoints, PREMIUM_USER_COFFEES_AVAILABLE, type PremiumStatus } from '@/lib/constants';
// import { getAuth } from 'firebase-admin/auth';
// import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function getLeaderboard(userId: string | null, userPoints: number = 0): Promise<LeaderboardEntry[]> {
    console.warn("Function 'getLeaderboard' is temporarily disabled.");
    return [];
    /*
    try {
        const adminDb = getAdminDb();
        const division = getDivisionByPoints(userPoints);
        const nextDivision = DIVISIONS.find(d => d.minPoints > division.minPoints);

        const leaderboardRef = adminDb.collection('leaderboard');
        
        let query = leaderboardRef.where('points', '>=', division.minPoints);

        if (nextDivision) {
             query = query.where('points', '<', nextDivision.minPoints);
        }
        
        const snapshot = await query.orderBy('points', 'desc').limit(20).get();

        if (snapshot.empty) {
            return [];
        }

        const leaderboard: LeaderboardEntry[] = snapshot.docs.map((doc, index) => {
            const data = doc.data();
            return {
                userId: data.userId,
                nickname: data.nickname,
                points: data.points,
                rank: index + 1,
            };
        });
        
        const userInTop20 = leaderboard.some(entry => entry.userId === userId);
        if (userId && !userInTop20) {
            const userLeaderboardDoc = await leaderboardRef.doc(userId).get();
            if (userLeaderboardDoc.exists) {
                const userData = userLeaderboardDoc.data() as LeaderboardEntry;
                const rankQuery = await leaderboardRef.where('points', '>', userData.points).count().get();
                const rank = rankQuery.data().count + 1;

                leaderboard.push({ ...userData, rank });
            }
        }


        return leaderboard;
    } catch (error) {
        console.warn("Could not fetch leaderboard. Firebase Admin SDK might not be configured.", error);
        return [];
    }
    */
}

export async function setNickname(
  userId: string,
  newNickname: string
): Promise<{ success: boolean; message: string }> {
  console.warn("Function 'setNickname' is temporarily disabled.");
  return { success: false, message: 'Função temporariamente desativada.' };
  /*
  if (!userId || !newNickname) {
    return { success: false, message: 'ID do usuário e apelido são obrigatórios.' };
  }
  if (newNickname.length < 3 || newNickname.length > 15) {
     return { success: false, message: 'O apelido deve ter entre 3 e 15 caracteres.' };
  }
  if (!/^[a-zA-Z0-9_]+$/.test(newNickname)) {
      return { success: false, message: 'Use apenas letras, números e underline (_).' };
  }
  
  const adminDb = getAdminDb();
  const userDocRef = adminDb.collection('users').doc(userId);
  const nicknameDocRef = adminDb.collection('nicknames').doc(newNickname.toLowerCase());

  try {
    const userDoc = await userDocRef.get();
    if (!userDoc.exists) {
      throw new Error("Usuário não encontrado.");
    }
    const userData = userDoc.data();
    if (userData?.nickname) {
      throw new Error("O apelido só pode ser definido uma vez.");
    }

    const nicknameDoc = await nicknameDocRef.get();
    if (nicknameDoc.exists) {
      throw new Error('Este apelido já está em uso. Por favor, escolha outro.');
    }

    const batch = adminDb.batch();
    batch.set(nicknameDocRef, { userId: userId });
    batch.update(userDocRef, { nickname: newNickname });
    await batch.commit();

    return { success: true, message: 'Apelido salvo com sucesso!' };
  } catch (error: any) {
    console.error('Error in setNickname:', error);
    return { success: false, message: error.message || 'Não foi possível definir seu apelido.' };
  }
  */
}

export async function joinLeaderboard(
  userId: string,
): Promise<{ success: boolean; message: string }> {
  console.warn("Function 'joinLeaderboard' is temporarily disabled.");
  return { success: false, message: 'Função temporariamente desativada.' };
  /*
  if (!userId) {
    return { success: false, message: 'ID do usuário é obrigatório.' };
  }
  const adminDb = getAdminDb();
  const userDocRef = adminDb.collection('users').doc(userId);
  const leaderboardDocRef = adminDb.collection('leaderboard').doc(userId);

  try {
    const userDoc = await userDocRef.get();
    if (!userDoc.exists || !userDoc.data()?.nickname) {
      throw new Error("Usuário ou apelido não encontrado. Defina um apelido antes de entrar no ranking.");
    }
    const userData = userDoc.data()!;
    if (userData.isInLeaderboard) {
        throw new Error("Usuário já está no ranking.");
    }

    const batch = adminDb.batch();
    batch.set(leaderboardDocRef, {
      userId: userId,
      nickname: userData.nickname,
      points: userData.points || 0,
    });
    batch.update(userDocRef, { isInLeaderboard: true });
    await batch.commit();

    return { success: true, message: 'Bem-vindo(a) ao Ranking M.E.T.A.S!' };
  } catch (error: any)
  {
    console.error('Error in joinLeaderboard:', error);
    return { success: false, message: error.message || 'Não foi possível entrar no ranking.' };
  }
  */
}

export async function updateLeaderboardPoints(
    userId: string,
    userNickname: string,
    newPoints: number,
): Promise<{success: boolean}> {
    console.warn("Function 'updateLeaderboardPoints' is temporarily disabled.");
    return {success: false};
    /*
    if (!userId || !userNickname) {
        console.warn('updateLeaderboardPoints called without userId or nickname');
        return {success: false};
    }
    try {
        const adminDb = getAdminDb();
        const leaderboardDocRef = adminDb.collection('leaderboard').doc(userId);
        await leaderboardDocRef.set({ points: newPoints, nickname: userNickname, userId }, { merge: true });
        return {success: true};
    } catch (error) {
        console.warn("Could not update leaderboard. Firebase Admin SDK might not be configured.", error);
        return {success: false};
    }
    */
}

async function deleteCollection(collectionPath: string, batchSize: number) {
  /*
  const adminDb = getAdminDb();
  const collectionRef = adminDb.collection(collectionPath);
  const query = collectionRef.orderBy('__name__').limit(batchSize);

  return new Promise((resolve, reject) => {
    deleteQueryBatch(query, resolve).catch(reject);
  });
  */
}

async function deleteQueryBatch(query: any, resolve: (value: unknown) => void) {
  /*
  const adminDb = getAdminDb();
  const snapshot = await query.get();

  const batchSize = snapshot.size;
  if (batchSize === 0) {
    resolve(0);
    return;
  }

  const batch = adminDb.batch();
  snapshot.docs.forEach((doc) => {
    batch.delete(doc.ref);
  });
  await batch.commit();

  process.nextTick(() => {
    deleteQueryBatch(query, resolve);
  });
  */
}

export async function deleteUserAccount(userId: string): Promise<{ success: boolean; message: string }> {
  console.warn("Function 'deleteUserAccount' is temporarily disabled.");
  return { success: false, message: 'Função temporariamente desativada.' };
  /*
  if (!userId) {
    return { success: false, message: 'ID do usuário é obrigatório.' };
  }

  try {
    const adminDb = getAdminDb();
    const userDocRef = adminDb.collection('users').doc(userId);
    const userDoc = await userDocRef.get();
    const userData = userDoc.data();

    const batch = adminDb.batch();

    await deleteCollection(`users/${userId}/goals`, 50);
    await deleteCollection(`users/${userId}/journalEntries`, 50);
    await deleteCollection(`users/${userId}/pushSubscriptions`, 50);
    
    if(userData?.isInLeaderboard) {
        const leaderboardDocRef = adminDb.collection('leaderboard').doc(userId);
        batch.delete(leaderboardDocRef);
    }
    
    if(userData?.nickname) {
        const nicknameDocRef = adminDb.collection('nicknames').doc(userData.nickname.toLowerCase());
        batch.delete(nicknameDocRef);
    }

    batch.delete(userDocRef);

    await batch.commit();
    
    await getAuth().deleteUser(userId);

    return { success: true, message: 'Conta excluída com sucesso.' };
  } catch (error: any) {
    console.error('Error deleting user account:', error);
    let message = 'Não foi possível excluir a conta.';
    if(error.code === 'auth/requires-recent-login') {
        message = 'Esta é uma operação sensível e requer autenticação recente. Por favor, faça login novamente e tente excluir sua conta.'
    }
    return { success: false, message: message || 'Erro desconhecido ao excluir conta.' };
  }
  */
}

export async function purchaseCoffeesWithPoints(userId: string, amount: number, cost: number): Promise<{ success: boolean, message: string }> {
  console.warn("Function 'purchaseCoffeesWithPoints' is temporarily disabled.");
  return { success: false, message: 'Função temporariamente desativada.' };
  /*
  if (!userId) {
    return { success: false, message: 'ID do usuário é obrigatório.' };
  }
  const adminDb = getAdminDb();
  const userDocRef = adminDb.collection('users').doc(userId);

  try {
    await adminDb.runTransaction(async (transaction) => {
      const userDoc = await transaction.get(userDocRef);
      if (!userDoc.exists) {
        throw new Error("Usuário não encontrado.");
      }
      const userData = userDoc.data()!;
      if (userData.points < cost) {
        throw new Error("Pontos insuficientes.");
      }

      transaction.update(userDocRef, {
        points: FieldValue.increment(-cost),
        'coffees.available': FieldValue.increment(amount),
      });
    });

    return { success: true, message: 'Cafés comprados com sucesso!' };
  } catch (error: any) {
    console.error("Error purchasing coffees with points:", error);
    return { success: false, message: error.message || 'Não foi possível completar a compra.' };
  }
  */
}


export async function manuallyCheckAndSyncStripeSubscription(userId: string, userEmail: string): Promise<{ success: boolean, updatedStatus?: PremiumStatus }> {
    console.warn("Function 'manuallyCheckAndSyncStripeSubscription' is temporarily disabled.");
    return { success: false };
    /*
    if (!userId || !userEmail) {
        return { success: false };
    }

    try {
        const customers = await stripe.customers.list({ email: userEmail, limit: 1 });
        if (customers.data.length === 0) {
            console.log(`No Stripe customer found for email: ${userEmail}`);
            return { success: true }; 
        }
        const customerId = customers.data[0].id;

        const subscriptions = await stripe.subscriptions.list({
            customer: customerId,
            status: 'active',
            limit: 1,
        });

        if (subscriptions.data.length === 0) {
            console.log(`No active Stripe subscription found for customer: ${customerId}`);
            return { success: true };
        }
        const subscription = subscriptions.data[0];
        
        const adminDb = getAdminDb();
        const userDocRef = adminDb.collection('users').doc(userId);
        
        const planId = subscription.items.data[0]?.price.id;
        const planType = planId === process.env.STRIPE_MONTHLY_PRICE_ID ? 'Mensal' : 
                         planId === process.env.STRIPE_ANNUAL_PRICE_ID ? 'Anual' : 'Desconhecido';

        const expiresDate = new Date(subscription.current_period_end * 1000);

        const updatedStatus = {
            active: true,
            plan: planType,
            expires: expiresDate
        };
        
        const firestoreExpiresTimestamp = Timestamp.fromDate(expiresDate);

        await userDocRef.set({
            stripeCustomerId: customerId,
            premium: {
                ...updatedStatus,
                expires: firestoreExpiresTimestamp,
            },
            'coffees.available': FieldValue.increment(PREMIUM_USER_COFFEES_AVAILABLE),
        }, { merge: true });

        return { success: true, updatedStatus };

    } catch (error) {
        console.warn("Could not sync Stripe subscription, probably because Admin SDK is not configured.", error);
        return { success: false };
    }
    */
}
