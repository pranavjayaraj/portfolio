import { create } from '../../shared/utils/StyleSheet';
import { colors, typography } from '../../shared/constants/tokens';
import { Cursor, Prompt } from '../../shared/components';
import { ProjectCard } from './ProjectCard';
import { PROJECTS } from './data';

const styles = create({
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

export function ProjectsPage() {
  return (
    <div>
      <Prompt command="ls -la ~/projects" />

      <div style={styles.meta}>
        total {PROJECTS.length}&nbsp; |&nbsp; sorted by: date_modified&nbsp; |&nbsp; filter: all
      </div>

      {PROJECTS.map((project) => (
        <ProjectCard key={project.name} {...project} />
      ))}
    </div >
  );
}
