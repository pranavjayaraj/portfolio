import type { ReactNode } from 'react';
import { typography, tagVariants } from '../constants/tokens';
import type { TagVariant } from '../constants/tokens';

interface TagProps {
  children: ReactNode;
  variant?: TagVariant;
}

export function Tag({ children, variant = 'default' }: TagProps) {
  const { bg, border, color } = tagVariants[variant];

  const style = {
    background: bg,
    border: `1px solid ${border}`,
    color,
    fontSize: 11,
    padding: '2px 8px',
    fontFamily: typography.mono,
    display: 'inline-block' as const,
  };

  return <span style={style}>{children}</span>;
}
