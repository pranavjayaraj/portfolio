import { useState } from 'react';
import { create } from '../shared/utils/StyleSheet';
import { colors, typography } from '../shared/constants/tokens';
import { useNavigationStore } from '../store/useNavigationStore';
import { HelpDialog } from '../shared/components';

const WINDOW_DOTS = ['#ff5f57', '#febc2e', '#28c840'] as const;

const styles = create({
  root: {
    height: 36,
    borderBottom: `1px solid ${colors.border}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 16px',
    background: colors.barBg,
    flexShrink: 0,
    fontFamily: typography.mono,
  },
  dots: {
    display: 'flex',
    gap: 6,
    alignItems: 'center',
  },
  path: {
    color: colors.dim,
    fontSize: 12,
    letterSpacing: 1,
  },
  controls: {
    display: 'flex',
    gap: 12,
    alignItems: 'center',
    color: colors.dim,
    fontSize: 12,
    letterSpacing: 1,
  },
  helpBtn: {
    background: 'none',
    border: `1px solid ${colors.border}`,
    color: colors.green,
    cursor: 'pointer',
    fontFamily: typography.mono,
    fontSize: 11,
    letterSpacing: 1,
    padding: '2px 7px',
    lineHeight: 1.4,
  },
});

const dotStyle = (color: string) => ({
  width: 10,
  height: 10,
  borderRadius: '50%',
  background: color,
  display: 'inline-block' as const,
});

export function TitleBar() {
  const currentPage = useNavigationStore((s) => s.currentPage);
  const [showHelp, setShowHelp] = useState(false);

  return (
    <>
      <div style={styles.root}>
        <div style={styles.dots}>
          {WINDOW_DOTS.map((c) => (
            <span key={c} style={dotStyle(c)} />
          ))}
        </div>

        <div style={styles.path}>
          USER@PORTFOLIO:&nbsp;~/{currentPage}
        </div>

        <div style={styles.controls}>
          <button style={styles.helpBtn} onClick={() => setShowHelp(true)}>
            [?] help
          </button>
          <span>—</span>
          <span>□</span>
          <span>×</span>
        </div>
      </div>

      {showHelp && <HelpDialog onClose={() => setShowHelp(false)} />}
    </>
  );
}
