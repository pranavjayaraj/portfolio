import type { ReactNode } from 'react';
import { create } from '../../shared/utils/StyleSheet';
import { colors, typography } from '../../shared/constants/tokens';
import { Cursor, Prompt } from '../../shared/components';
import { WORK_EXPERIENCE, SKILLS, CERTIFICATIONS } from './data';
import type { ResumeEntry } from '../../types';

// ─── ResSection ───────────────────────────────────────────────────────────────

const sectionStyles = create({
  root: {
    marginBottom: 32,
  },
  heading: {
    color: colors.green,
    fontWeight: 'bold',
    fontSize: 11,
    letterSpacing: 3,
    marginBottom: 16,
    borderBottom: `1px solid ${colors.darkBorder}`,
    paddingBottom: 8,
    fontFamily: typography.mono,
  },
});

function ResSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div style={sectionStyles.root}>
      <div style={sectionStyles.heading}>{title}</div>
      {children}
    </div>
  );
}

// ─── ResEntry ─────────────────────────────────────────────────────────────────

const entryStyles = create({
  root: {
    marginBottom: 22,
    paddingLeft: 16,
    borderLeft: `2px solid ${colors.tagBorder}`,
  },
  titleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: 4,
  },
  role: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 13,
    fontFamily: typography.mono,
  },
  period: {
    color: colors.dim,
    fontSize: 11,
    fontFamily: typography.mono,
  },
  company: {
    color: colors.dimGreen,
    fontSize: 12,
    marginBottom: 10,
    fontFamily: typography.mono,
  },
  point: {
    color: colors.dimText,
    fontSize: 12,
    lineHeight: 1.7,
    marginBottom: 4,
    fontFamily: typography.mono,
  },
  arrow: {
    color: colors.green,
  },
});

function ResEntryItem({ company, role, period, location, points }: ResumeEntry) {
  return (
    <div style={entryStyles.root}>
      <div style={entryStyles.titleRow}>
        <span style={entryStyles.role}>{role}</span>
        <span style={entryStyles.period}>{period}</span>
      </div>
      <div style={entryStyles.company}>{company} · {location}</div>
      <div>
        {points.map((point, i) => (
          <div key={i} style={entryStyles.point}>
            <span style={entryStyles.arrow}>→ </span>
            {point}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ResumePage ───────────────────────────────────────────────────────────────

const pageStyles = create({
  root: {
    maxWidth: 760,
  },
  card: {
    border: `1px solid ${colors.border}`,
    padding: 32,
    background: colors.bg,
  },
  identity: {
    marginBottom: 28,
    paddingBottom: 24,
    borderBottom: `1px solid ${colors.darkBorder}`,
  },
  name: {
    color: colors.green,
    fontSize: 22,
    fontWeight: 900,
    letterSpacing: 3,
    marginBottom: 6,
    fontFamily: typography.mono,
  },
  title: {
    color: colors.white,
    fontSize: 13,
    marginBottom: 12,
    fontFamily: typography.mono,
  },
  contactRow: {
    display: 'flex',
    gap: 24,
    flexWrap: 'wrap',
    fontSize: 11,
    color: colors.dim,
    fontFamily: typography.mono,
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px 24px',
    paddingLeft: 16,
  },
  skillItem: {
    fontSize: 12,
    fontFamily: typography.mono,
  },
  skillLabel: {
    color: colors.green,
    fontSize: 11,
    letterSpacing: 1,
  },
  skillValue: {
    color: colors.dimText,
  },
  educationBlock: {
    paddingLeft: 16,
    borderLeft: `2px solid ${colors.tagBorder}`,
  },
  eduDegree: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 4,
    fontFamily: typography.mono,
  },
  eduSchool: {
    color: colors.dimGreen,
    fontSize: 12,
    marginBottom: 8,
    fontFamily: typography.mono,
  },
  eduGpa: {
    color: colors.dimText,
    fontSize: 12,
    fontFamily: typography.mono,
  },
  certBlock: {
    paddingLeft: 16,
  },
  certItem: {
    color: colors.dimText,
    fontSize: 12,
    marginBottom: 8,
    fontFamily: typography.mono,
  },
  certCheck: {
    color: colors.green,
  },
  footer: {
    marginTop: 20,
  },
});

export function ResumePage() {
  return (
    <div style={pageStyles.root}>
      <Prompt command="cat resume.pdf | pretty-print" />

      <div style={pageStyles.card}>
        <div style={pageStyles.identity}>
          <div style={pageStyles.name}>PRANAV JAYARAJ</div>
          <div style={pageStyles.title}>Senior Mobile Software Engineer</div>
          <div style={pageStyles.contactRow}>
            <span>pranavjayaraj7@gmail.com</span>
            <span>github.com/pranavjayaraj</span>
            <span>India</span>
          </div>
        </div>

        <ResSection title="// WORK_EXPERIENCE">
          {WORK_EXPERIENCE.map((entry) => (
            <ResEntryItem key={entry.company} {...entry} />
          ))}
        </ResSection>

        <ResSection title="// SKILLS">
          <div style={pageStyles.skillsGrid}>
            {SKILLS.map(({ label, value }) => (
              <div key={label} style={pageStyles.skillItem}>
                <span style={pageStyles.skillLabel}>{label}: </span>
                <span style={pageStyles.skillValue}>{value}</span>
              </div>
            ))}
          </div>
        </ResSection>

        <ResSection title="// EDUCATION">
          <div style={pageStyles.educationBlock}>
            <div style={pageStyles.eduDegree}>B.Tech in Computer Science & Engineering</div>
            <div style={pageStyles.eduSchool}>University · 2014 – 2018</div>
            <div style={pageStyles.eduGpa}>
              GPA: 8.7 / 10.0&nbsp;·&nbsp;Specialization in Mobile & Distributed Systems
            </div>
          </div>
        </ResSection>

        <ResSection title="// CERTIFICATIONS">
          <div style={pageStyles.certBlock}>
            {CERTIFICATIONS.map((cert) => (
              <div key={cert} style={pageStyles.certItem}>
                <span style={pageStyles.certCheck}>✓ </span>
                {cert}
              </div>
            ))}
          </div>
        </ResSection>
      </div>
    </div>
  );
}
