import type { CSSProperties } from 'react';

/**
 * Web equivalent of React Native's StyleSheet.create().
 * Keeps style definitions out of JSX and co-located with their component.
 */
type NamedStyles<T> = { [P in keyof T]: CSSProperties };

export function create<T extends NamedStyles<T>>(styles: T): T {
  return styles;
}
