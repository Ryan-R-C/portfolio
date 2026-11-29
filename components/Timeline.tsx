import type { TimelineItem } from '@/content/types';
import { Text } from './Text';

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="timeline">
      {items.map((t) => (
        <li key={t.date + t.role} className={t.current ? 'tl-item is-current' : t.ongoing ? 'tl-item is-ongoing' : 'tl-item'}>
          <span className="tl-date">{t.date}</span>
          <div className="tl-body">
            <span className="tl-dot" aria-hidden="true" />
            {t.org && <p className="tl-org">{t.org}</p>}
            <p className="tl-text">{t.role}</p>
            {t.line && (
              <p className="tl-text">
                <Text>{t.line}</Text>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
