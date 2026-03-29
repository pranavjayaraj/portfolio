import type { CSSProperties } from 'react';
import { create } from '../../shared/utils/StyleSheet';
import { colors, typography } from '../../shared/constants/tokens';
import { Cursor, Prompt, Tag } from '../../shared/components';
import { useHover } from '../../shared/hooks';
import { PostCard } from './PostCard';
import { useBlogPost } from './useBlogPost';
import { POSTS } from './data';

// ─── Back Button ──────────────────────────────────────────────────────────────

function getBackButtonStyle(isHovered: boolean): CSSProperties {
  return {
    background: isHovered ? colors.hoverBg : 'transparent',
    border: `1px solid ${colors.dimGreen}`,
    color: isHovered ? colors.green : colors.dimGreen,
    padding: '4px 14px',
    cursor: 'pointer',
    fontSize: 12,
    fontFamily: typography.mono,
    marginBottom: 28,
    transition: 'all 0.15s',
  };
}

interface BackButtonProps {
  onClick: () => void;
}

function BackButton({ onClick }: BackButtonProps) {
  const { isHovered, onMouseEnter, onMouseLeave } = useHover();
  return (
    <button
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={getBackButtonStyle(isHovered)}
    >
      ← cd ..
    </button>
  );
}

// ─── Post Detail ──────────────────────────────────────────────────────────────

const detailStyles = create({
  root: {
    maxWidth: 720,
  },
  header: {
    borderLeft: `2px solid ${colors.green}`,
    paddingLeft: 20,
    marginBottom: 30,
  },
  title: {
    color: colors.green,
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: typography.mono,
    marginBottom: 6,
  },
  meta: {
    color: colors.dim,
    fontSize: 11,
    fontFamily: typography.mono,
    marginBottom: 8,
  },
  tagRow: {
    display: 'flex',
    gap: 8,
  },
  body: {
    color: colors.dimText,
    fontSize: 13,
    lineHeight: 1.85,
    fontFamily: typography.mono,
  },
  paragraph: {
    marginBottom: 20,
  },
  footer: {
    marginTop: 36,
  },
});

// ─── Post List ────────────────────────────────────────────────────────────────

const listStyles = create({
  meta: {
    color: colors.dim,
    fontSize: 12,
    marginBottom: 28,
    paddingLeft: 20,
    fontFamily: typography.mono,
  },
  footer: {
    marginTop: 20,
  },
});

// ─── BlogPage ─────────────────────────────────────────────────────────────────

export function BlogPage() {
  const { selectedPost, selectPost, clearPost } = useBlogPost();

  if (selectedPost) {
    return (
      <div style={detailStyles.root}>
        <Prompt command={`cat ./posts/${selectedPost.id}.md`} />
        <BackButton onClick={clearPost} />

        <div style={detailStyles.header}>
          <div style={detailStyles.title}>{selectedPost.title}</div>
          <div style={detailStyles.meta}>
            {selectedPost.date}&nbsp;·&nbsp;{selectedPost.readTime} read
          </div>
          <div style={detailStyles.tagRow}>
            {selectedPost.tags.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
        </div>

        <div style={detailStyles.body}>
          {selectedPost.body.split('\n\n').map((para, i) => (
            <p key={i} style={detailStyles.paragraph}>{para}</p>
          ))}
        </div>

      </div>
    );
  }

  return (
    <div>
      <Prompt command="ls -la ~/blog" />
      <div style={listStyles.meta}>
        {POSTS.length} posts&nbsp; |&nbsp; latest: {POSTS[0].date}
      </div>

      {POSTS.map((post) => (
        <PostCard key={post.id} post={post} onClick={selectPost} />
      ))}

    </div>
  );
}
