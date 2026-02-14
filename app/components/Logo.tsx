import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="font-display text-2xl font-bold tracking-tight" aria-label="Studia inicio">
      <span className="text-primary">Stud</span>
      <span className="text-mint">i</span>
      <span className="text-mint">a</span>
    </Link>
  );
}
