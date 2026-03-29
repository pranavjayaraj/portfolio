import { useEffect } from 'react';
import { create } from '../utils/StyleSheet';
import { colors, typography } from '../constants/tokens';

const COMMANDS = [
  { cmd: 'cd home',     desc: 'navigate to home page' },
  { cmd: 'cd projects', desc: 'navigate to projects page' },
  { cmd: 'cd blog',     desc: 'navigate to blog page' },
  { cmd: 'cd resume',   desc: 'navigate to resume page' },
];

const styles = create({
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.75)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  dialog: {
    background: colors.barBg,
    border: `1px solid ${colors.border}`,
    fontFamily: typography.mono,
    width: 480,
    maxWidth: '90vw',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 16px',
    borderBottom: `1px solid ${colors.border}`,
  },
  title: {
    color: colors.green,
    fontSize: 13,
    letterSpacing: 1,
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: colors.dim,
    cursor: 'pointer',
    fontFamily: typography.mono,
    fontSize: 14,
    padding: '0 4px',
    lineHeight: 1,
  },
  body: {
    padding: '20px 24px',
  },
  sectionLabel: {
    color: colors.dim,
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 12,
  },
  row: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 16,
    marginBottom: 10,
  },
  cmd: {
    color: colors.green,
    fontSize: 13,
    minWidth: 140,
  },
  desc: {
    color: colors.dimText,
    fontSize: 12,
  },
  footer: {
    borderTop: `1px solid ${colors.border}`,
    padding: '8px 24px',
    color: colors.dim,
    fontSize: 11,
    letterSpacing: 1,
  },
});

interface HelpDialogProps {
  onClose: () => void;
}

export function HelpDialog({ onClose }: HelpDialogProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <span style={styles.title}>HELP — available commands</span>
          <button style={styles.closeBtn} onClick={onClose}>×</button>
        </div>
        <div style={styles.body}>
          <div style={styles.sectionLabel}>NAVIGATION</div>
          {COMMANDS.map(({ cmd, desc }) => (
            <div key={cmd} style={styles.row}>
              <span style={styles.cmd}>{cmd}</span>
              <span style={styles.desc}># {desc}</span>
            </div>
          ))}
        </div>
        <div style={styles.footer}>press ESC or click outside to close</div>
      </div>
    </div>
  );
}
