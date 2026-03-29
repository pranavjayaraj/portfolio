import { useState, useRef, useEffect } from 'react';
import { create } from '../utils/StyleSheet';
import { colors, typography } from '../constants/tokens';
import { useNavigationStore } from '../../store/useNavigationStore';
import type { PageId } from '../../types';
import { Cursor } from './Cursor';

const CD_MAP: Record<string, PageId> = {
  home: 'HOME',
  projects: 'PROJECTS',
  blog: 'BLOG',
  resume: 'RESUME',
};

const styles = create({
  wrapper: {
    borderTop: `1px solid ${colors.border}`,
    background: colors.barBg,
    padding: '8px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: 0,
    fontFamily: typography.mono,
    fontSize: 13,
  },
  prompt: {
    color: colors.green,
    whiteSpace: 'nowrap',
    flexShrink: 0,
  },
  input: {
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: colors.white,
    fontFamily: typography.mono,
    fontSize: 13,
    flex: 1,
    caretColor: colors.green,
  },
  error: {
    color: '#ff4444',
    fontFamily: typography.mono,
    fontSize: 12,
    padding: '2px 52px 6px',
    background: colors.barBg,
  },
});

export function TerminalInput() {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigationStore((s) => s.navigate);
  const inputRef = useRef<HTMLInputElement>(null);

  // Clear error when user starts typing again
  useEffect(() => {
    if (error && value) setError('');
  }, [value]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== 'Enter') return;
    const trimmed = value.trim().toLowerCase();
    const parts = trimmed.split(/\s+/);

    if (parts[0] === 'cd' && parts[1]) {
      const page = CD_MAP[parts[1]];
      if (page) {
        navigate(page);
        setValue('');
        setError('');
      } else {
        setError(`cd: ${parts[1]}: no such page. Try: home, projects, blog, resume`);
        setValue('');
      }
    } else if (trimmed) {
      setError(`command not found: ${parts[0]}. Try: cd home | cd projects | cd blog | cd resume`);
      setValue('');
    }
  }

  return (
    <div>
      {error && <div style={styles.error}>{error}</div>}
      <div style={styles.wrapper} onClick={() => inputRef.current?.focus()}>
        <span style={styles.prompt}>user@portfolio:~$ </span>
        <Cursor />
        <input
          ref={inputRef}
          style={styles.input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          placeholder=""
        />
      </div>
    </div>
  );
}
