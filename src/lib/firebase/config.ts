import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported, logEvent, Analytics } from 'firebase/analytics';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

let analyticsInstance: Analytics | null = null;

export async function getAnalyticsInstance() {
  if (analyticsInstance) return analyticsInstance;
  if (typeof window === 'undefined') return null;
  if (!(await isSupported())) return null;
  analyticsInstance = getAnalytics(app);
  return analyticsInstance;
}

export async function safeLogAnalytics(eventName: string, params: Record<string, unknown>) {
  const analytics = await getAnalyticsInstance();
  if (analytics) logEvent(analytics, eventName, params);
}
