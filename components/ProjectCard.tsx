import Link from 'next/link';
import type { Project } from '@/content/types';
import { stackOf } from '@/content/projects';
import { projectHref, type Locale } from '@/lib/i18n';
import { Cover } from './Cover';
import { ArrowRight } from './Icons';
import { Text } from './Text';

export function ProjectCard({ project, locale, viewLabel }: { project: Project; locale: Locale; viewLabel: string }) {
  return (
    <Link href={projectHref(locale, project.slug)} className="card project-card" data-reveal>
      <Cover
        kind={project.cover}
        image={project.coverImage ? { src: project.coverImage.src, alt: '' } : undefined}
        // Thumbnail on mobile (see .project-card in globals.css): Next serves 256w/384w, not 768w
        sizes="(min-width: 1280px) 384px, (min-width: 761px) 50vw, 96px"
      />
      <div className="project-card-body">
        <p className="label">{project.type[locale]}</p>
        <h3 className="h3">{project.title[locale]}</h3>
        <p className="small muted">{project.summary[locale]}</p>
        <ul className="chips" aria-label="Stack">
          {stackOf(project, locale).map((s) => (
            <li key={s} className={s.startsWith('[') ? 'chip chip-ph' : 'chip'}>
              <Text>{s}</Text>
            </li>
          ))}
        </ul>
        <span className="card-cta">
          {viewLabel}
          <ArrowRight />
        </span>
      </div>
    </Link>
  );
}
