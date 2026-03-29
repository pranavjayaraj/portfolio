import { useState, useEffect } from 'react';

const BLINK_INTERVAL_MS = 530;

export function useBlinkingCursor(): boolean {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setVisible((v) => !v), BLINK_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return visible;
}
