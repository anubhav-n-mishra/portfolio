'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Atlas from '@/components/Atlas';

const IDELayout = dynamic(() => import('@/components/IDELayout'), {
  ssr: false,
  loading: () => <div className="entry" role="status">Opening workspace…</div>,
});

export default function Home() {
  const [mode, setMode] = useState('initial');
  useEffect(() => {
    const sync = () => setMode(location.hash === '#ide' ? 'ide' :
      !location.hash && matchMedia('(min-width: 851px)').matches ? 'choose' : 'portfolio');
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  if (mode === 'ide') return <IDELayout />;
  const chooser = (
    <main className="entry">
      <section>
        <small>ANUBHAV MISHRA　 /　 FORWARD DEPLOYED ENGINEER</small>
        <h1>Choose your <em>view.</em></h1>
        <div>
          <a href="#top"><span>01　 /　 PORTFOLIO</span>Normal view ↗</a>
          <a href="#ide"><span>02　 /　 SOURCE CODE</span>IDE view ↗</a>
        </div>
      </section>
    </main>
  );
  if (mode === 'choose') return chooser;
  if (mode === 'initial') return <div className="initial-view">{chooser}<Atlas /></div>;
  return <Atlas />;
}
