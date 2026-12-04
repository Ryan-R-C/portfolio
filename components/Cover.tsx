import Image from 'next/image';
import type { Project } from '@/content/types';
import { blurProps } from '@/lib/blur';

type Props = {
  kind: Project['cover'];
  label?: string;
  /** Real cover; without it a CSS mockup in the same framing is drawn. */
  image?: { src: string; alt: string };
  sizes?: string;
  priority?: boolean;
};

export function Cover({ kind, label, image, sizes = '(min-width: 1280px) 384px, (min-width: 761px) 50vw, 100vw', priority }: Props) {
  if (image) {
    return (
      <div className="cover has-image">
        <div className="cover-in">
          <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} {...blurProps(image.src)} />
        </div>
      </div>
    );
  }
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
