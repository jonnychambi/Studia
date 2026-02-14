import { collection, getDocs } from 'firebase/firestore';
import { db } from './config';
import { Program } from '@/types';
import localSeed from '@/lib/seed.json';

export async function fetchPrograms(): Promise<Program[]> {
  try {
    const snapshot = await getDocs(collection(db, 'programs'));
    if (snapshot.empty) return localSeed as Program[];
    return snapshot.docs.map((doc) => ({ id: doc.id, ...(doc.data() as Omit<Program, 'id'>) }));
  } catch {
    return localSeed as Program[];
  }
}

export async function fetchProgramById(id: string): Promise<Program | null> {
  const all = await fetchPrograms();
  return all.find((program) => program.id === id) ?? null;
}
