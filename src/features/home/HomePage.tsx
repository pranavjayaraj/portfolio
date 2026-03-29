import { create } from '../../shared/utils/StyleSheet';
import { colors, typography } from '../../shared/constants/tokens';
import { Cursor, Prompt, TermBlock } from '../../shared/components';

const CONTACT_ROWS = [
  { key: 'EMAIL   ', value: 'pranavjayaraj7@gmail.com' },
  { key: 'GITHUB  ', value: 'github.com/pranavjayaraj' },
  { key: 'LOCATION', value: 'India' },
] as const;

const BIO_BLOCKS = [
  {
    tag: 'KOTLIN_FIRST',
    body: 'Leveraging typesafe paradigms to build robust, scalable applications. Expertise in Coroutines, Flow, and Multiplatform development.',
  },
  {
    tag: 'JETPACK_COMPOSE',
    body: 'Declarative UI mastery. Shaping modern user experiences through modular, reusable components and seamless state management.',
  },
  {
    tag: 'CLEAN_ARCHITECTURE',
    body: 'Domain-driven design with strict separation of concerns. MVVM, MVI patterns applied across large-scale production applications.',
  },
  {
    tag: 'PERFORMANCE_OBSESSED',
    body: 'Profiling, benchmarking, and optimizing rendering pipelines. Startup time reduction and smooth 60fps delivery at scale.',
  },
] as const;

const styles = create({
  heroWrapper: {
    marginBottom: 40,
  },
  heroTitle: {
    fontSize: 72,
    fontWeight: 900,
    color: colors.white,
    letterSpacing: -2,
    lineHeight: 1,
    marginBottom: 20,
    fontFamily: typography.display,
  },
  heroSubtitle: {
    color: colors.dim,
    fontSize: 13,
    lineHeight: 1.75,
    maxWidth: 600,
    fontFamily: typography.mono,
    margin: 0,
  },
  bioWrapper: {
    marginBottom: 40,
  },
  contactWrapper: {
    paddingLeft: 20,
    fontSize: 13,
    fontFamily: typography.mono,
    marginBottom: 40,
  },
  contactRow: {
    marginBottom: 6,
  },
  contactKey: {
    color: colors.green,
  },
  contactValue: {
    color: colors.dimText,
  },
  statusValue: {
    color: colors.green,
  },
});

export function HomePage() {
  return (
    <div>
      <Prompt command="whoami" />

      <div style={styles.heroWrapper}>
        <div style={styles.heroTitle}>
          MOBILE<br />DEVELOPER
        </div>
        <p style={styles.heroSubtitle}>
          senior software engineer specializing in the construction of high-performance
          mobile ecosystems. focusing on reactive patterns, clean architecture, and the
          intersection of material design and pixel-perfect execution.
        </p>
      </div>

      <Prompt command="cat bio.txt" />
      <div style={styles.bioWrapper}>
        {BIO_BLOCKS.map(({ tag, body }) => (
          <TermBlock key={tag} tag={tag}>{body}</TermBlock>
        ))}
      </div>

      <Prompt command="cat contact.txt" />
      <div style={styles.contactWrapper}>
        {CONTACT_ROWS.map(({ key, value }) => (
          <div key={key} style={styles.contactRow}>
            <span style={styles.contactKey}>{key}  </span>
            <span style={styles.contactValue}>{value}</span>
          </div>
        ))}
        <div style={styles.contactRow}>
          <span style={styles.contactKey}>STATUS  </span>
          <span style={styles.statusValue}>● OPEN TO OPPORTUNITIES</span>
        </div>
      </div>
    </div>
  );
}
