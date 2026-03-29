import { create } from '../shared/utils/StyleSheet';
import { colors, typography } from '../shared/constants/tokens';
import { useNavigationStore } from '../store/useNavigationStore';
import { SidebarItem } from './SidebarItem';
import type { NavItem } from '../types';

const NAV_ITEMS: NavItem[] = [
  { label: '~/HOME',     icon: '▣', page: 'HOME'     },
  { label: '~/PROJECTS', icon: '▣', page: 'PROJECTS' },
  { label: '~/BLOG',     icon: '▣', page: 'BLOG'     },
  { label: '~/RESUME',   icon: '▣', page: 'RESUME'   },
];

const styles = create({
  root: {
    width: 220,
    borderRight: `1px solid ${colors.border}`,
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    background: colors.sidebarBg,
  },
  header: {
    padding: '20px 16px',
    borderBottom: `1px solid ${colors.border}`,
  },
  title: {
    color: colors.green,
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 4,
    fontFamily: typography.mono,
  },
  version: {
    color: colors.dim,
    fontSize: 11,
    fontFamily: typography.mono,
  },
  nav: {
    flex: 1,
    padding: '12px 0',
  },
});

export function Sidebar() {
  const currentPage = useNavigationStore((s) => s.currentPage);
  const navigate    = useNavigationStore((s) => s.navigate);

  return (
    <div style={styles.root}>
      <div style={styles.header}>
        <div style={styles.title}>DIRECTORY_TREE</div>
        <div style={styles.version}>v2.4.0-STABLE</div>
      </div>
      <nav style={styles.nav}>
        {NAV_ITEMS.map((item) => (
          <SidebarItem
            key={item.page}
            {...item}
            active={currentPage === item.page}
            onClick={() => navigate(item.page)}
          />
        ))}
      </nav>
    </div>
  );
}
