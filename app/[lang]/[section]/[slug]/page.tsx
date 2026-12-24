import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDictionary, contact } from '@/content';
import { getProject, nextProject, projects, stackOf } from '@/content/projects';
import type { Project } from '@/content/types';
import { isLocale, ogBase, otherLocale, projectHref, projectSegment, locales, type Locale } from '@/lib/i18n';
import { blurProps } from '@/lib/blur';
import { jsonLd, projectBreadcrumbJsonLd, projectJsonLd } from '@/lib/json-ld';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { imageSize } from '@/lib/image-size';
import { Cover } from '@/components/Cover';
import { FlowDiagram } from '@/components/FlowDiagram';
import { RevealObserver } from '@/components/RevealObserver';
import { Text, isPlaceholder } from '@/components/Text';
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@/components/Icons';

type Params = { params: Promise<{ lang: string; section: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    projects.map((p) => ({ lang, section: projectSegment[lang], slug: p.slug })),
  );
}

function resolve(lang: string, section: string, slug: string) {
  if (!isLocale(lang) || section !== projectSegment[lang]) return null;
  const project = getProject(slug);
  return project ? { locale: lang as Locale, project } : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, section, slug } = await params;
  const r = resolve(lang, section, slug);
  if (!r) return {};
  const { locale, project } = r;
  const title = project.title[locale];
  const description = project.summary[locale];
  return {
    title,
    description,
    alternates: {
      canonical: projectHref(locale, slug),
      languages: { 'pt-BR': projectHref('pt', slug), en: projectHref('en', slug), 'x-default': projectHref('en', slug) },
    },
    openGraph: { type: 'article', ...ogBase(locale), title: `${title} — Ryan Costa`, description, url: projectHref(locale, slug) },
  };
}

function ProjectLinks({ project, locale, labels }: { project: Project; locale: Locale; labels: Record<'github' | 'site' | 'figma', string> }) {
  if (!project.links.length) return null;
  return (
    <ul className="btn-row project-links">
      {project.links.map((l) =>
        l.href ? (
          <li key={l.href}>
            <a className="btn btn-secondary" href={l.href} target="_blank" rel="noopener">
              {l.label?.[locale] ?? labels[l.kind]}
              <ArrowUpRight />
            </a>
          </li>
        ) : (
          <li key={l.kind} className="small">
            <span className="ph">[{labels[l.kind]}: {locale === 'pt' ? 'link a confirmar' : 'link to confirm'}]</span>
          </li>
        ),
      )}
    </ul>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { lang, section, slug } = await params;
  const r = resolve(lang, section, slug);
  if (!r) notFound();
  const { locale, project } = r;
  const t = getDictionary(locale);
  const sections = project.sections[locale];
  const next = nextProject(slug);
  const isCase = project.cover === 'flow';
  const langHrefs = { [locale]: projectHref(locale, slug), [otherLocale(locale)]: projectHref(otherLocale(locale), slug) } as Record<Locale, string>;

  return (
    <>
      <div id="top" />
      <a href="#conteudo" className="skip">
        {t.nav.skip}
      </a>
      <Header
        locale={locale}
        nav={t.nav}
        anchors={t.anchors}
        langHrefs={langHrefs}
        resume={{ href: t.resumeHref, label: t.hero.ctaResume }}
        staticActive="projects"
      />

      <main id="conteudo" tabIndex={-1}>
        <section className="wrap project-top">
          <Link className="back" href={`/${locale}#${t.anchors.projects}`}>
            <ArrowLeft />
            {t.project.back}
          </Link>
          <div className="project-head">
            <div>
              <p className="label">{project.type[locale]}</p>
              <h1 className="display display-sm">{project.title[locale]}</h1>
              <p className="featured-context">{project.summary[locale]}</p>
            </div>
            <div className="project-head-side">
              <ProjectLinks project={project} locale={locale} labels={t.project.links} />
              {!isCase && (
                <div className="project-stack">
                  <span className="label">{t.project.stackLabel}</span>
                  <ul className="chips">
                    {stackOf(project, locale).map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
          {isCase && project.facts && (
            <dl className="facts">
              {project.facts[locale].map((f) => (
                <div key={f.label}>
                  <dt className="label">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
              <div>
                <dt className="label">{t.project.stackLabel}</dt>
                <dd>
                  <ul className="chips">
                    {stackOf(project, locale).map((s) => (
                      <li key={s} className={isPlaceholder(s) ? 'chip chip-ph' : 'chip'}>
                        {s}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          )}
        </section>

        <section className="wrap project-media">
          {isCase ? (
            <FlowDiagram
              large
              steps={t.featured.flow}
              aiStep={t.featured.aiStep}
              label={t.featured.flowLabel}
              legend={locale === 'pt' ? { ai: 'Etapa conduzida por IA', person: 'Etapa com pessoa' } : { ai: 'AI-led step', person: 'Step with a person' }}
            />
          ) : (
            <>
              <div className={project.coverImage ? 'cover-lg has-image' : 'cover-lg'}>
                <Cover
                  kind={project.cover}
                  label={t.project.coverLabel}
                  image={project.coverImage ? { src: project.coverImage.src, alt: project.coverImage.alt[locale] } : undefined}
                  sizes="(min-width: 1248px) 1200px, 100vw"
                  priority
                />
              </div>
              {project.gallery?.length ? (
                <ul className={project.gallery.length % 3 === 0 ? 'gallery' : 'gallery gallery-two'}>
                  {project.gallery.map((g) => (
                    <li key={g.src} className="gallery-item">
                      <figure>
                        <a href={g.src} target="_blank" rel="noopener" className="gallery-link">
                          <Image
                            src={g.src}
                            alt={g.alt[locale]}
                            {...imageSize(g.src)}
                            {...blurProps(g.src)}
                            fetchPriority="low"
                            sizes={project.gallery!.length % 3 === 0 ? '(min-width: 1248px) 384px, (min-width: 761px) 33vw, 100vw' : '(min-width: 1248px) 600px, (min-width: 761px) 50vw, 100vw'}
                          />
                        </a>
                        {g.caption && <figcaption className="label">{g.caption[locale]}</figcaption>}
                      </figure>
                    </li>
                  ))}
                </ul>
              ) : project.gallerySlots ? (
                <ul className="gallery">
                  {Array.from({ length: project.gallerySlots }, (_, i) => (
                    <li key={i} className="gallery-slot">
                      <span className="label">
                        <Text>{t.project.galleryTodo}</Text>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          )}
        </section>

        <section className={isCase ? 'wrap project-body is-case' : 'wrap project-body'}>
          {isCase && (
            <nav className="toc" aria-label={t.project.onThisPage}>
              <p className="label label-strong">{t.project.onThisPage}</p>
              {sections.map((s, i) => (
                <a key={s.id} href={`#${s.id}`}>
                  {String(i + 1).padStart(2, '0')} {s.heading}
                </a>
              ))}
            </nav>
          )}
          <div className="project-blocks">
            {sections.map((s, i) => (
              <article key={s.id} id={s.id} className="block" data-reveal>
                <p className="label">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="h-block">{s.heading}</h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 32)}>
                    <Text>{p}</Text>
                  </p>
                ))}
                {s.items && (
                  <ol className="decisions">
                    {s.items.map((item, j) => (
                      <li key={item.title} className="card decision">
                        <span className="label">{String.fromCharCode(65 + j)}</span>
                        <div>
                          <h3 className="h4">
                            <Text>{item.title}</Text>
                          </h3>
                          <p className="small">
                            <Text>{item.text}</Text>
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </article>
            ))}
            {isCase && (
              <aside className="card mini-case" aria-labelledby="h-mini" data-reveal>
                <p className="stat-value stat-sm">{t.featured.mini.value}</p>
                <div>
                  <p className="label">{t.featured.mini.label}</p>
                  <h2 id="h-mini" className="h4">
                    {t.featured.mini.title}
                  </h2>
                  <p className="small muted">{t.featured.mini.text}</p>
                  <p className="small">
                    <Text>{t.featured.mini.todo}</Text>
                  </p>
                </div>
              </aside>
            )}
          </div>
        </section>

        <section className="wrap project-end">
          <Link className="card next-card" href={projectHref(locale, next.slug)}>
            <div>
              <p className="label">{t.project.next}</p>
              <p className="next-title">{next.title[locale]}</p>
              <p className="small muted">{next.type[locale]}</p>
            </div>
            <ArrowRight size={28} strokeWidth={1.5} />
          </Link>
          <div className="card cta-card">
            <div>
              <p className="cta-title">{t.project.contactTitle}</p>
              <p className="small muted">{t.project.contactSupport}</p>
            </div>
            <div className="btn-row">
              <a className="btn btn-primary" href={`/${locale}#${t.anchors.contact}`}>
                {t.project.contactCta}
                <ArrowRight />
              </a>
              <a className="btn btn-secondary btn-sm" href={`mailto:${contact.email}`}>
                {t.hero.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer locale={locale} top={t.footer.top} langHrefs={langHrefs} langLabel={t.nav.language} />
      <RevealObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(projectBreadcrumbJsonLd(locale, project)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(projectJsonLd(locale, project)) }} />
    </>
  );
}
