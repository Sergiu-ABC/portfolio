import type { Project } from '../content';
import { ScreenshotGallery } from './ScreenshotGallery';
import { ButtonLink, EngineeringNotes, EntryHeader, FactList, Tags } from './ui';

// The shared layout for projects without a diagram or demo of their own.
// University projects are `minor`: a smaller title on a hollow node.
export function ProjectEntry({ project }: { project: Project }) {
  return (
    <section className={`log-section${project.minor ? ' log-section-tight' : ''}`} aria-labelledby={project.id}>
      <div className="container-log">
        <div className="entry">
          <EntryHeader id={project.id} title={project.title} date={project.date}
            status={project.minor ? undefined : project.status} meta={project.minor ? project.status : undefined}
            node={project.minor ? 'hollow' : 'filled'} size={project.minor ? 'md' : 'lg'} />

          <p className="entry-tagline">{project.tagline}</p>
          <div className="entry-grid">
            <div className="entry-copy">
              <p>{project.summary}</p>
              {project.features.length > 0 && (
                <ul className="feature-list">
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
              <div className="entry-actions">
                {project.links.map((link, i) => (
                  <ButtonLink key={link.href} href={link.href} variant={i === 0 ? 'primary' : 'secondary'} external>
                    {link.label}
                  </ButtonLink>
                ))}
              </div>
            </div>
            <div className="entry-side">
              <FactList facts={project.facts} />
              <Tags tags={project.tags} label="Built with" />
            </div>
          </div>

          <EngineeringNotes notes={project.engineering} />
          <ScreenshotGallery gallery={project.gallery} title={project.title} />
        </div>
      </div>
    </section>
  );
}
