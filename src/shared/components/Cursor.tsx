import type { CSSProperties } from 'react';
import { colors } from '../constants/tokens';
import { useBlinkingCursor } from '../hooks/useBlinkingCursor';

const baseCursorStyle: CSSProperties = {
  color: colors.green,
  fontWeight: 'bold',
};

function getCursorStyle(visible: boolean): CSSProperties {
  return { ...baseCursorStyle, opacity: visible ? 1 : 0 };
}

export function Cursor() {
  const visible = useBlinkingCursor();
  return <span style={getCursorStyle(visible)}>█</span>;
}
