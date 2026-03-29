import { useState, useEffect, useRef, useCallback } from 'react';

const TICK_INTERVAL_MS = 1000;
const CPU_MIN = 4;
const CPU_RANGE = 22;

interface StatusBarState {
  cpu: number;
  ramGb: number;
  formattedUptime: string;
}

function formatUptime(seconds: number): string {
  const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export function useStatusBar(): StatusBarState {
  const startRef = useRef(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [cpu, setCpu] = useState(12);

  const tick = useCallback(() => {
    setElapsed(Math.floor((Date.now() - startRef.current) / 1000));
    setCpu(Math.floor(Math.random() * CPU_RANGE + CPU_MIN));
  }, []);

  useEffect(() => {
    const timer = setInterval(tick, TICK_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [tick]);

  return {
    cpu,
    ramGb: 4.2,
    formattedUptime: formatUptime(elapsed),
  };
}
