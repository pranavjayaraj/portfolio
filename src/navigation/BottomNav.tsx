import type { CSSProperties } from 'react';
import { create } from '../shared/utils/StyleSheet';
import { colors, typography } from '../shared/constants/tokens';
import { useNavigationStore } from '../store/useNavigationStore';
import { useHover } from '../shared/hooks';
import type { PageId } from '../types';

const BOTTOM_NAV_PAGES: PageId[] = ['HOME', 'PROJECTS', 'RESUME'];

const styles = create({
  root: {
    position: 'absolute',
    bottom: 30,
    right: 0,
    display: 'flex',
    fontFamily: typography.mono,
    fontSize: 11,
    letterSpacing: 1,
    borderTop: `1px solid ${colors.border}`,
    borderLeft: `1px solid ${colors.border}`,
  },
});

function getButtonStyle(active: boolean, isHovered: boolean): CSSProperties {
  return {
    background: active ? colors.accentBg : 'transparent',
    border: 'none',
    borderRight: `1px solid ${colors.border}`,
    color: active ? colors.green : isHovered ? colors.white : colors.dim,
    padding: '6px 16px',
    cursor: 'pointer',
    fontFamily: typography.mono,
    fontSize: 11,
    letterSpacing: 1,
    transition: 'all 0.15s',
  };
}

interface BottomNavButtonProps {
  page: PageId;
  active: boolean;
  onClick: () => void;
}

function BottomNavButton({ page, active, onClick }: BottomNavButtonProps) {
  const { isHovered, onMouseEnter, onMouseLeave } = useHover();

  return (
    <button
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={getButtonStyle(active, isHovered)}
    >
      {page}
    </button>
  );
}

export function BottomNav() {
  const currentPage = useNavigationStore((s) => s.currentPage);
  const navigate    = useNavigationStore((s) => s.navigate);

  return (
    <div style={styles.root}>
      {BOTTOM_NAV_PAGES.map((page) => (
        <BottomNavButton
          key={page}
          page={page}
          active={currentPage === page}
          onClick={() => navigate(page)}
        />
      ))}
    </div>
  );
}
