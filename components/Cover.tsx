import type { Project } from '@/content/types';

/**
 * Standardized 16:10 cover drawn in CSS until real screenshots are added
 * under /public/projects/<slug>/ (see README). Decorative only.
 */
export function Cover({ kind, label }: { kind: Project['cover']; label?: string }) {
  return (
    <div className="cover" aria-hidden="true">
      <div className="cover-in">
        {kind === 'phone' ? (
          <>
            <div className="mock mock-phone">
              <span className="bar w50 tall" />
              <span className="fill" />
              <span className="bar" />
              <span className="bar w70" />
            </div>
            <div className="mock mock-phone offset">
              <span className="fill" />
              <span className="bar" />
              <span className="bar w60" />
            </div>
          </>
        ) : (
          <div className="mock mock-browser">
            <div className="mock-chrome">
              <i />
              <i />
              <i />
            </div>
            <div className="mock-body">
              <span className="bar w45 tall" />
              <span className="bar w80" />
              <span className="bar w65" />
              <span className="fill" />
            </div>
          </div>
        )}
      </div>
      {label && <span className="label cover-label">{label}</span>}
    </div>
  );
}
