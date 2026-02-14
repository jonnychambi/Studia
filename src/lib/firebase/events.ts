import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, safeLogAnalytics } from './config';
import { EventPayload } from '@/types';

export async function trackEvent(payload: EventPayload) {
  await safeLogAnalytics(payload.event_name, payload.metadata);
  await addDoc(collection(db, 'events'), {
    ...payload,
    firestore_timestamp: serverTimestamp()
  });
}
