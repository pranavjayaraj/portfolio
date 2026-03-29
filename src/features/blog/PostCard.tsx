import type { CSSProperties } from 'react';
import { create } from '../../shared/utils/StyleSheet';
import { colors, typography } from '../../shared/constants/tokens';
import { Tag } from '../../shared/components';
import { useHover } from '../../shared/hooks';
import type { BlogPost } from '../../types';

interface PostCardProps {
  post: BlogPost;
  onClick: (post: BlogPost) => void;
}

const styles = create({
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  date: {
    color: colors.dim,
    fontSize: 11,
    fontFamily: typography.mono,
    whiteSpace: 'nowrap',
  },
  excerpt: {
    color: '#888888',
    fontSize: 13,
    lineHeight: 1.65,
    marginBottom: 12,
    fontFamily: typography.mono,
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  readTime: {
    color: colors.dimGreen,
    fontSize: 12,
    fontFamily: typography.mono,
  },
});

function getCardStyle(isHovered: boolean): CSSProperties {
  return {
    border: `1px solid ${isHovered ? colors.green : colors.border}`,
    borderLeft: `3px solid ${isHovered ? colors.green : colors.dimGreen}`,
    padding: '18px 24px',
    marginBottom: 14,
    background: isHovered ? colors.hoverBg : 'transparent',
    transition: 'all 0.18s ease',
    cursor: 'pointer',
  };
}

function getTitleStyle(isHovered: boolean): CSSProperties {
  return {
    color: isHovered ? colors.green : colors.white,
    fontWeight: 'bold',
    fontSize: 14,
    fontFamily: typography.mono,
    flex: 1,
    marginRight: 20,
    transition: 'color 0.18s',
  };
}

export function PostCard({ post, onClick }: PostCardProps) {
  const { isHovered, onMouseEnter, onMouseLeave } = useHover();

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={() => onClick(post)}
      style={getCardStyle(isHovered)}
    >
      <div style={styles.header}>
        <span style={getTitleStyle(isHovered)}>{post.title}</span>
        <span style={styles.date}>{post.date}</span>
      </div>

      <p style={styles.excerpt}>{post.excerpt}</p>

      <div style={styles.footer}>
        <span style={styles.readTime}>▸ {post.readTime} read</span>
        {post.tags.map((t) => <Tag key={t} variant="dim">{t}</Tag>)}
      </div>
    </div>
  );
}
