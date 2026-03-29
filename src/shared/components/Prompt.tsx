import { create } from '../utils/StyleSheet';
import { colors, typography } from '../constants/tokens';

interface PromptProps {
  command: string;
}

const styles = create({
  root: {
    marginBottom: 10,
    fontFamily: typography.mono,
    fontSize: 13,
  },
  user: {
    color: colors.green,
  },
  command: {
    color: colors.white,
  },
});

export function Prompt({ command }: PromptProps) {
  return (
    <div style={styles.root}>
      <span style={styles.user}>user@portfolio:~$ </span>
      <span style={styles.command}>{command}</span>
    </div>
  );
}
