type Props = {
  steps: string[];
  aiStep: number;
  label: string;
  large?: boolean;
  legend?: { ai: string; person: string };
};

/** Admissão Digital flow, drawn in thin lines with the palette — no real screens. */
export function FlowDiagram({ steps, aiStep, label, large, legend }: Props) {
  return (
    <figure className={large ? 'flow flow-lg' : 'flow'}>
      <figcaption className="flow-head">
        <span className="label label-strong">{label}</span>
      </figcaption>
      <ol className="flow-steps">
        {steps.map((step, i) => (
          <li key={step} className={i === aiStep ? 'flow-step is-ai' : 'flow-step'}>
            <span className="label">{String(i + 1).padStart(2, '0')}</span>
            <span className="flow-name">{step}</span>
          </li>
        ))}
      </ol>
      {legend && (
        <div className="flow-legend label">
          <span><i className="swatch is-ai" aria-hidden="true" />{legend.ai}</span>
          <span><i className="swatch" aria-hidden="true" />{legend.person}</span>
        </div>
      )}
    </figure>
  );
}
