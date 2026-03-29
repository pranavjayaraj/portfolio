import type { ReactNode } from 'react';
import { create } from '../utils/StyleSheet';
import { colors, typography } from '../constants/tokens';

interface TermBlockProps {
  tag: string;
  children: ReactNode;
}

const styles = create({
  root: {
    marginBottom: 28,
    paddingLeft: 20,
    borderLeft: `2px solid ${colors.dimGreen}`,
  },
  tag: {
    color: colors.green,
    fontWeight: 'bold',
    marginBottom: 8,
    fontSize: 13,
    fontFamily: typography.mono,
  },
  body: {
    color: colors.dimText,
    lineHeight: 1.65,
    fontSize: 13,
    fontFamily: typography.mono,
  },
});

export function TermBlock({ tag, children }: TermBlockProps) {
  return (
    <div style={styles.root}>
      <div style={styles.tag}>[ {tag} ]</div>
      <div style={styles.body}>{children}</div>
    </div>
  );
}
