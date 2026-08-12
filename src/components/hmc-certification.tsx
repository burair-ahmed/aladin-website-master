const HMC_VERIFICATION_URL = "https://halalhmc.org/outlets/aladins-kebabish/";

type HmcCertificationProps = {
  compact?: boolean;
};

export function HmcCertification({ compact = false }: HmcCertificationProps) {
  return (
    <aside
      className={`hmc-certification${compact ? " hmc-certification-compact" : ""}`}
      aria-label="Restaurant halal certification"
    >
      <span className="hmc-certification-context">Restaurant assurance</span>
      <a href={HMC_VERIFICATION_URL} target="_blank" rel="noopener noreferrer">
        HMC Certified
      </a>
      {!compact && <p>Halal standards independently monitored by HMC.</p>}
    </aside>
  );
}
