let ready: Promise<boolean> | undefined;
export function prepareOffline() {
  if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator))
    return Promise.resolve(false);
  return ready ??= (async () => {
    const sw = navigator.serviceWorker;
    const registration = sw.register('/sw.js');
    if (sw.controller) { void registration.catch(()=>{}); return true; }
    await registration;
    if (sw.controller) return true;
    return new Promise<boolean>(resolve => {
      const finish = () => {
        clearTimeout(timer);
        sw.removeEventListener('controllerchange',finish);
        resolve(Boolean(sw.controller));
      };
      const timer = setTimeout(finish, 12000);
      sw.addEventListener('controllerchange',finish);
      if (sw.controller) finish();
    });
  })().catch(()=>false);
}
