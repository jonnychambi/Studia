'use client';

import { useEffect } from 'react';

export function ProgramViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    console.log('view_program', { slug });
  }, [slug]);

  return null;
}
