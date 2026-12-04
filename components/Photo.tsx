import Image from 'next/image';
import { blurProps } from '@/lib/blur';

/** 4:5 portrait in the hero (public/ryan-costa.png, 434 × 542). */
export function Photo({ alt }: { alt: string }) {
  return (
    <div className="photo">
      <Image
        src="/ryan-costa.png"
        alt={alt}
        width={434}
        height={542}
        sizes="(min-width: 761px) 384px, 60vw"
        priority
        fetchPriority="high"
        {...blurProps('/ryan-costa.png')}
      />
    </div>
  );
}
