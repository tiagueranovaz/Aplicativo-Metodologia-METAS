
import admin from 'firebase-admin';

// Esta é uma implementação segura para evitar que o deploy quebre.
// O SDK do Admin não será inicializado no ambiente de build/produção
// a menos que a chave de serviço esteja explicitamente configurada como um segredo.

let adminDb: admin.firestore.Firestore;
let adminAuth: admin.auth.Auth;
let initialized = false;

function initializeFirebaseAdmin() {
  if (initialized) return;

  // No ambiente de produção do App Hosting, as variáveis de ambiente não são
  // definidas diretamente no código. Se esta variável não existir,
  // o Admin SDK não deve ser inicializado para não quebrar o app.
  if (!process.env.FIREBASE_SERVICE_ACCOUNT_KEY_BASE64) {
    console.warn('Firebase Admin SDK not initialized. Service account key is not available in this environment.');
    return;
  }

  try {
    const serviceAccountKeyBase64 = process.env.FIREBASE_SERVICE_ACCOUNT_KEY_BASE64;
    const serviceAccountJson = Buffer.from(serviceAccountKeyBase64, 'base64').toString('utf-8');
    const serviceAccount = JSON.parse(serviceAccountJson);

    if (admin.apps.length === 0) {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      console.log('Firebase Admin SDK initialized successfully.');
    }
    
    adminDb = admin.firestore();
    adminAuth = admin.auth();
    initialized = true;

  } catch (error) {
    console.error('CRITICAL: Could not initialize Firebase Admin SDK. Service account key might be invalid or malformed.', error);
  }
}

// A inicialização agora é preguiçosa e mais segura.
const ensureInitialized = () => {
    if (!initialized) {
        initializeFirebaseAdmin();
    }
    if (!initialized) {
        throw new Error("Firebase Admin SDK is not available. Check server logs for initialization errors.");
    }
};

export const getAdminDb = () => {
    ensureInitialized();
    return adminDb;
};

export const getAdminAuth = () => {
    ensureInitialized();
    return adminAuth;
};
