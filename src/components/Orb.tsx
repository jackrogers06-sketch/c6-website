/**
 * C6's floating orb: a soft, liquid sphere of electric green and teal light.
 * Pure CSS (gradients, border-radius morph, transforms), so it costs almost
 * nothing to render. Its brightness follows --orb-energy (0 to 1) on any
 * ancestor, which the readiness quiz raises as visitors answer.
 */
export function Orb({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`orb ${className}`}>
      <div className="orb-halo" />
      <div className="orb-body">
        <div className="orb-swirl" />
        <div className="orb-core" />
        <div className="orb-shine" />
      </div>
    </div>
  );
}
