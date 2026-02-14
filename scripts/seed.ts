import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFile } from 'node:fs/promises';

async function run() {
  const serviceAccountPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (!serviceAccountPath) throw new Error('Define GOOGLE_APPLICATION_CREDENTIALS con path al service account JSON.');
  const raw = await readFile(serviceAccountPath, 'utf8');
  const creds = JSON.parse(raw);

  initializeApp({ credential: cert(creds) });
  const db = getFirestore();

  const seedRaw = await readFile('src/lib/seed.json', 'utf8');
  const programs = JSON.parse(seedRaw) as Array<Record<string, unknown>>;

  await Promise.all(programs.map(async (program) => {
    const id = String(program.id);
    await db.collection('programs').doc(id).set(program, { merge: true });
  }));

  console.log(`Seed completado: ${programs.length} programas en collection programs.`);
}

run().catch((error) => {
  console.error('Error en seed:', error);
  process.exit(1);
});
