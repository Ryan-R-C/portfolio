import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { contact, getDictionary } from '@/content';
import { cardProjects } from '@/content/projects';
import { isLocale, projectHref, siteUrl, type Locale, ogBase } from '@/lib/i18n';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SectionHead } from '@/components/SectionHead';
import { FlowDiagram } from '@/components/FlowDiagram';
import { ProjectCard } from '@/components/ProjectCard';
import { Timeline } from '@/components/Timeline';
import { CopyEmail } from '@/components/CopyEmail';
import { Photo } from '@/components/Photo';
import { RevealObserver } from '@/components/RevealObserver';
import { Text } from '@/components/Text';
import { ArrowRight, ArrowUpRight, Download, GitHub, LinkedIn, Mail } from '@/components/Icons';

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: { absolute: t.meta.title },
    description: t.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { 'pt-BR': '/pt', en: '/en', 'x-default': '/en' },
    },
    openGraph: { type: 'website', ...ogBase(lang), title: t.meta.title, description: t.meta.description, url: `/${lang}` },
  };
}

export default async function Home({ params }: Params) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const t = getDictionary(locale);
  const a = t.anchors;
  const langHrefs = { pt: '/pt', en: '/en' };

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ryan Costa',
    jobTitle: t.meta.personTitle,
    url: `${siteUrl}/${locale}`,
    email: `mailto:${contact.email}`,
    worksFor: { '@type': 'Organization', name: 'Stefanini Brasil' },
    sameAs: [contact.linkedin, contact.github],
  };

  return (
    <>
      <div id="top" />
      <a href="#conteudo" className="skip">
        {t.nav.skip}
      </a>
      <Header
        locale={locale}
        nav={t.nav}
        anchors={a}
        langHrefs={langHrefs}
        resume={{ href: t.resumeHref, label: t.hero.ctaResume }}
      />

      <main id="conteudo" tabIndex={-1}>
        {/* Hero */}
        <section className="wrap hero" aria-labelledby="hero-name">
          <div className="hero-text">
            <p className="label label-strong">{t.hero.role}</p>
            <h1 id="hero-name" className="display">
              {t.hero.name}
            </h1>
            <p className="lead">{t.hero.tagline}</p>
            <div className="btn-row">
              <a className="btn btn-primary" href={`#${a.projects}`}>
                {t.hero.ctaProjects}
                <ArrowRight />
              </a>
              <a className="btn btn-secondary" href={t.resumeHref} download>
                {t.hero.ctaResume}
                <Download />
              </a>
            </div>
            <ul className="social-row">
              <li>
                <a className="social" href={contact.linkedin} rel="me noopener" target="_blank">
                  <LinkedIn size={18} />
                  LinkedIn
                </a>
              </li>
              <li>
                <a className="social" href={contact.github} rel="me noopener" target="_blank">
                  <GitHub size={18} />
                  GitHub
                </a>
              </li>
              <li>
                <a className="social" href={`mailto:${contact.email}`}>
                  <Mail size={18} />
                  {t.hero.email}
                </a>
              </li>
            </ul>
            <p className="status">
              <span className="status-dot" aria-hidden="true" />
              <span>{t.hero.status}</span>
              <span className="status-sep muted-mono" aria-hidden="true">·</span>
              <span className="status-loc muted-mono">{t.hero.location}</span>
            </p>
          </div>
          <div className="hero-photo">
            <Photo alt={t.hero.photoAlt} />
          </div>
        </section>

        {/* Numbers */}
        <section className="stats" aria-label={t.statsLabel}>
          <dl className="wrap stats-grid">
            {t.stats.map((s) => (
              <div key={s.value} className="stat">
                <dt className={s.accent ? 'stat-value is-accent' : 'stat-value'}>{s.value}</dt>
                <dd className="stat-label">{s.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div id={a.projects} className="anchor-group">
          {/* 01 Featured */}
          <section className="wrap section" aria-labelledby="h-featured">
            <SectionHead id="h-featured" label={t.sections.featured} title="Admissão Digital" />
            <div className="featured" data-reveal>
              <div className="featured-top">
                <div>
                  <p className="label">{t.featured.meta}</p>
                  <p className="featured-context">{t.featured.context}</p>
                </div>
                <Link className="btn btn-primary" href={projectHref(locale, 'admissao-digital')}>
                  {t.featured.cta}
                  <ArrowRight />
                </Link>
              </div>
              <div className="featured-cols">
                <div>
                  <h3 className="label">{t.featured.problemLabel}</h3>
                  <p>{t.featured.problem}</p>
                </div>
                <div>
                  <h3 className="label">{t.featured.roleLabel}</h3>
                  <p>{t.featured.role}</p>
                </div>
                <div>
                  <h3 className="label">{t.featured.resultLabel}</h3>
                  <p>{t.featured.result}</p>
                </div>
              </div>
              <FlowDiagram steps={t.featured.flow} aiStep={t.featured.aiStep} label={t.featured.flowLabel} />
              <aside className="card mini-case" aria-labelledby="h-mini">
                <p className="stat-value">{t.featured.mini.value}</p>
                <div>
                  <p className="label">{t.featured.mini.label}</p>
                  <h3 id="h-mini" className="h3">
                    {t.featured.mini.title}
                  </h3>
                  <p className="muted">{t.featured.mini.text}</p>
                  <p className="small">
                    <Text>{t.featured.mini.todo}</Text>
                  </p>
                </div>
              </aside>
            </div>
          </section>

          {/* 02 Projects */}
          <section className="wrap section" aria-labelledby="h-projects">
            <SectionHead id="h-projects" label={t.sections.projects} title={t.titles.projects} />
            <div className="project-grid">
              {cardProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} locale={locale} viewLabel={t.card.view} />
              ))}
            </div>
          </section>
        </div>

        {/* 03 About */}
        <section id={a.about} className="wrap section" aria-labelledby="h-about">
          <SectionHead id="h-about" label={t.sections.about} title={t.titles.about} />
          <div className="about" data-reveal>
            <div className="about-text">
              {t.about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div>
              <h3 className="label tl-heading">{t.about.timelineLabel}</h3>
              <Timeline items={t.about.timeline} />
            </div>
          </div>
        </section>

        {/* 04 Stack */}
        <section id={a.stack} className="wrap section" aria-labelledby="h-stack">
          <SectionHead id="h-stack" label={t.sections.stack} title={t.titles.stack} />
          <h3 className="label stack-sub">{t.stack.principalLabel}</h3>
          <ul className="principal-grid">
            {t.stack.principal.map((s) => (
              <li key={s.name} className="card principal" data-reveal>
                <div className="principal-top">
                  <span className="tech-badge" aria-hidden="true">
                    {s.abbr}
                  </span>
                  <span className="label">
                    <Text>{s.since}</Text>
                  </span>
                </div>
                <h4 className="h4">{s.name}</h4>
                <p className="small muted">
                  <Text>{s.line}</Text>
                </p>
              </li>
            ))}
          </ul>
          <div className="groups">
            {t.stack.groups.map((g) => (
              <div key={g.name} className="group" data-reveal>
                <h3 className="label label-strong">{g.name}</h3>
                <ul className="chips">
                  {g.items.map((item) => (
                    <li key={item} className={item.startsWith('[') ? 'chip chip-ph' : 'chip'}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 05 Contact */}
        <section id={a.contact} className="wrap section contact" aria-labelledby="h-contact">
          <SectionHead id="h-contact" label={t.sections.contact} title={t.contact.title} size="xl" />
          <p className="lead" data-reveal>
            {t.contact.support}
          </p>
          <div className="contact-row" data-reveal>
            <a className="contact-email" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <CopyEmail email={contact.email} copy={t.contact.copy} copied={t.contact.copied} />
          </div>
          <ul className="social-row contact-links">
            <li>
              <a className="social" href={contact.linkedin} target="_blank" rel="me noopener">
                LinkedIn <ArrowUpRight size={14} />
              </a>
            </li>
            <li>
              <a className="social" href={contact.github} target="_blank" rel="me noopener">
                GitHub <ArrowUpRight size={14} />
              </a>
            </li>
            <li>
              <a className="social" href={t.resumeHref} download>
                {t.contact.resume} <Download size={14} />
              </a>
            </li>
          </ul>
        </section>
      </main>

      <Footer locale={locale} top={t.footer.top} langHrefs={langHrefs} langLabel={t.nav.language} />
      <RevealObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
    </>
  );
}
