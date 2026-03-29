import { create } from './shared/utils/StyleSheet';
import { colors, typography } from './shared/constants/tokens';
import { ErrorBoundary, TerminalInput } from './shared/components';
import { Sidebar, TitleBar, StatusBar, BottomNav } from './navigation';
import { useNavigationStore } from './store/useNavigationStore';
import { HomePage } from './features/home';
import { ProjectsPage } from './features/projects';
import { BlogPage } from './features/blog';
import { ResumePage } from './features/resume';

const styles = create({
  root: {
    background: colors.bg,
    color: colors.white,
    fontFamily: typography.mono,
    height: '100vh',
    width: '100vw',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    position: 'relative',
  },
  body: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  main: {
    flex: 1,
    overflowY: 'auto',
    padding: '40px 52px',
    scrollbarWidth: 'thin',
    scrollbarColor: `${colors.dimGreen} transparent`,
  },
});

function PageContent() {
  const currentPage = useNavigationStore((s) => s.currentPage);

  return (
    <ErrorBoundary>
      {currentPage === 'HOME' && <HomePage />}
      {currentPage === 'PROJECTS' && <ProjectsPage />}
      {currentPage === 'BLOG' && <BlogPage />}
      {currentPage === 'RESUME' && <ResumePage />}
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <div style={styles.root}>
      <TitleBar />

      <div style={styles.body}>
        <Sidebar />
        <main style={styles.main}>
          <PageContent />
        </main>
      </div>

      <TerminalInput />
      <StatusBar />
    </div>
  );
}
