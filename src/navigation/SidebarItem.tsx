import type { CSSProperties } from 'react';
import { colors, typography } from '../shared/constants/tokens';
import { useHover } from '../shared/hooks';
import type { PageId } from '../types';

interface SidebarItemProps {
  label: string;
  icon: string;
  page: PageId;
  active: boolean;
  onClick: () => void;
}

function getButtonStyle(active: boolean, isHovered: boolean): CSSProperties {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    width: '100%',
    padding: '10px 16px',
    background: active ? colors.accentBg : isHovered ? colors.hoverSide : 'transparent',
    border: 'none',
    borderLeft: `3px solid ${active ? colors.green : 'transparent'}`,
    color: active ? colors.green : isHovered ? colors.white : colors.dim,
    cursor: 'pointer',
    fontFamily: typography.mono,
    fontSize: 13,
    textAlign: 'left',
    transition: 'all 0.15s ease',
    letterSpacing: 0.5,
  };
}

const iconStyle: CSSProperties = {
  opacity: 0.5,
  fontSize: 9,
};

export function SidebarItem({ label, icon, active, onClick }: SidebarItemProps) {
  const { isHovered, onMouseEnter, onMouseLeave } = useHover();

  return (
    <button
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={getButtonStyle(active, isHovered)}
    >
      <span style={iconStyle}>{icon}</span>
      {label}
    </button>
  );
}
