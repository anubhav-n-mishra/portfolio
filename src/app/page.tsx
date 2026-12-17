'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Atlas from '@/components/Atlas';

const IDELayout = dynamic(() => import('@/components/IDELayout'), { ssr: false });

export default function Home() {
  const [ide, setIde] = useState(false);
  useEffect(() => {
    const sync = () => setIde(window.location.hash === '#ide');
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  return ide ? <IDELayout /> : <Atlas />;
}
