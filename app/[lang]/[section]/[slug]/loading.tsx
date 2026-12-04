/**
 * Shown instantly when a project link is clicked before its page was prefetched,
 * so the click gets feedback while the page data arrives. Mirrors the project
 * page layout (back link, label, title, summary, cover) to avoid layout shift.
 */
export default function Loading() {
  return (
    <main className="skeleton" aria-busy="true">
      <span className="visually-hidden" role="status">
        Carregando… / Loading…
      </span>
      <section className="wrap project-top" aria-hidden="true">
        <div className="sk sk-back" />
        <div className="project-head">
          <div>
            <div className="sk sk-label" />
            <div className="sk sk-title" />
            <div className="sk sk-line" />
            <div className="sk sk-line sk-short" />
          </div>
        </div>
      </section>
      <section className="wrap project-media" aria-hidden="true">
        <div className="sk sk-cover" />
      </section>
    </main>
  );
}
