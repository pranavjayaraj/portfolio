import { create } from '../shared/utils/StyleSheet';
import { colors, typography } from '../shared/constants/tokens';
import { useStatusBar } from '../shared/hooks';

const styles = create({
  root: {
    height: 28,
    borderTop: `1px solid ${colors.border}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 16px',
    fontSize: 11,
    color: colors.dim,
    background: colors.barBg,
    flexShrink: 0,
    fontFamily: typography.mono,
  },
  connectionRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    color: colors.green,
    fontSize: 8,
  },
  connectionLabel: {
    color: colors.dimGreen,
  },
  metricsRow: {
    display: 'flex',
    gap: 20,
  },
});

export function StatusBar() {
  const { cpu, ramGb, formattedUptime } = useStatusBar();

  return (
    <div style={styles.root}>
      <div style={styles.connectionRow}>
        <span style={styles.dot}>●</span>
        <span style={styles.connectionLabel}>CONNECTION: SECURE</span>
      </div>
      <div style={styles.metricsRow}>
        <span>SYS_READY</span>
        <span>CPU: {cpu}%</span>
        <span>RAM: {ramGb}GB</span>
        <span>UPTIME: {formattedUptime}</span>
      </div>
    </div>
  );
}
