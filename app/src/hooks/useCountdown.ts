import { useEffect, useState } from 'react';

export function useCountdown(initial?: number) {
  const [sec, setSec] = useState(initial ?? 0);
  useEffect(() => {
    if (!initial) return;
    const t = setInterval(() => setSec((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(t);
  }, [initial]);
  return sec;
}

export const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
