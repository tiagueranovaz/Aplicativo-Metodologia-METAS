
'use server';

// As funcionalidades de IA foram completamente desativadas para garantir a publicação.
// Implementações "dummy" (falsas) foram fornecidas para que a interface do usuário não quebre.
// Assim que a publicação for bem-sucedida, reintroduziremos a IA com a configuração correta de segredos.

// Dummy types
export type MotivationalContentInput = {
  goalTarget: string;
  goalDescription: string;
  currentStreak: number;
};
export type MotivationalContentOutput = {
  motivationalContent: string;
};

export type EasierMicroGoalInput = {
  goalTarget: string;
  originalMicroGoal: string;
  mood: string;
};
export type EasierMicroGoalOutput = {
  suggestedMicroGoal: string;
};

export type SpeechOutput = {
  media: string;
};

export type SuggestGoalInput = {
  journalEntry: string;
};
export type SuggestGoalOutput = {
  suggestedTarget: string;
  suggestedMicroGoal: string;
  category: string;
};


// Dummy Implementations
export async function generateMotivationalContent(
  input: MotivationalContentInput
): Promise<MotivationalContentOutput> {
  console.warn("AI FUNCTIONALITY IS DISABLED FOR DEPLOYMENT.");
  return {
    motivationalContent: 'Continue firme! Cada passo te aproxima do seu objetivo.',
  };
}

export async function generateEasierMicroGoal(
  input: EasierMicroGoalInput
): Promise<EasierMicroGoalOutput> {
  console.warn("AI FUNCTIONALITY IS DISABLED FOR DEPLOYMENT.");
  return {
    suggestedMicroGoal: 'Que tal apenas respirar fundo por um minuto hoje?',
  };
}

export async function generateDevotionalAudio(text: string): Promise<SpeechOutput> {
  console.warn("AI FUNCTIONALITY IS DISABLED FOR DEPLOYMENT.");
  throw new Error('A geração de áudio está temporariamente desativada.');
}

export async function suggestGoalFromJournal(
  input: SuggestGoalInput
): Promise<SuggestGoalOutput> {
  console.warn("AI FUNCTIONALITY IS DISABLED FOR DEPLOYMENT.");
  throw new Error('A sugestão de metas por IA está temporariamente desativada.');
}
