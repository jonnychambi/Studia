import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from './config';
import { LeadInput } from '@/types';

export async function createLead(lead: LeadInput) {
  await addDoc(collection(db, 'leads'), {
    ...lead,
    createdAt: serverTimestamp()
  });
}
