import type { CSSProperties } from 'react';
import { create } from '../../shared/utils/StyleSheet';
import { colors, typography } from '../../shared/constants/tokens';
import { Tag } from '../../shared/components';
import { useHover } from '../../shared/hooks';
import type { Project } from '../../types';

const styles = create({
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  name: {
    color: colors.green,
    fontWeight: 'bold',
    fontSize: 14,
    fontFamily: typography.mono,
  },
  meta: {
    display: 'flex',
    gap: 10,
    alignItems: 'center',
  },
  year: {
    color: colors.dim,
    fontSize: 11,
    fontFamily: typography.mono,
  },
  desc: {
    color: '#999999',
    fontSize: 13,
    lineHeight: 1.65,
    marginBottom: 14,
    fontFamily: typography.mono,
  },
  tags: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
  },
});

function getCardStyle(isHovered: boolean): CSSProperties {
  return {
    border: `1px solid ${isHovered ? colors.green : colors.border}`,
    borderLeft: `3px solid ${colors.green}`,
    padding: '20px 24px',
    marginBottom: 18,
    background: isHovered ? colors.accentBg : 'transparent',
    transition: 'all 0.18s ease',
    cursor: 'default',
  };
}

export function ProjectCard({ name, year, status, desc, tags }: Project) {
  const { isHovered, onMouseEnter, onMouseLeave } = useHover();
  const isProduction = status === 'PRODUCTION';

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={getCardStyle(isHovered)}
    >
      <div style={styles.header}>
        <span style={styles.name}>{name}</span>
        <div style={styles.meta}>
          <span style={styles.year}>{year}</span>
          <Tag variant={isProduction ? 'default' : 'yellow'}>{status}</Tag>
        </div>
      </div>

      <p style={styles.desc}>{desc}</p>

      <div style={styles.tags}>
        {tags.map((t) => <Tag key={t}>{t}</Tag>)}
      </div>
    </div>
  );
}
