export function SectionHead({ label, title, id, size = 'h2' }: { label: string; title: string; id: string; size?: 'h2' | 'xl' }) {
  return (
    <div className="section-head" data-reveal>
      <p className="label">{label}</p>
      <h2 id={id} className={size === 'xl' ? 'h-contact' : 'h2'}>
        {title}
      </h2>
      {size === 'h2' && <hr className="rule" />}
    </div>
  );
}
