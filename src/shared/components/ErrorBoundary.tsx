import { Component } from 'react';
import type { ReactNode, ErrorInfo } from 'react';
import { create } from '../utils/StyleSheet';
import { colors, typography } from '../constants/tokens';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

const styles = create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    padding: '40px',
    fontFamily: typography.mono,
  },
  title: {
    color: colors.green,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  message: {
    color: colors.dimText,
    fontSize: 12,
    maxWidth: 480,
    lineHeight: 1.65,
    textAlign: 'center',
  },
});

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div style={styles.container}>
            <div style={styles.title}>[ RENDER_ERROR ]</div>
            <div style={styles.message}>{this.state.message}</div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
