import '../styles/Marquee.css';

const companies = [
  { name: 'Larsen & Toubro', sector: 'Infrastructure', initials: 'L&T' },
  { name: 'Tata Projects', sector: 'Construction', initials: 'TP' },
  { name: 'Adani Ports', sector: 'Logistics', initials: 'AP' },
  { name: 'Shapoorji Pallonji', sector: 'Real Estate', initials: 'SP' },
  { name: 'GMR Group', sector: 'Infrastructure', initials: 'GM' },
  { name: 'IRB Infra', sector: 'Roads', initials: 'IR' },
  { name: 'NCC Limited', sector: 'Construction', initials: 'NC' },
  { name: 'Bharat Forge', sector: 'Automotive', initials: 'BF' },
  { name: 'Hindustan Zinc', sector: 'Mining', initials: 'HZ' },
  { name: 'Welspun Corp', sector: 'Steel Pipes', initials: 'WC' },
  { name: 'JSW Cement', sector: 'Construction', initials: 'JC' },
  { name: 'Kalpataru', sector: 'Power & Infra', initials: 'KL' },
];

function CompanyChip({ company }) {
  return (
    <div className="marquee-company">
      <div className="marquee-company__icon">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="3" y="10" width="14" height="7" rx="1" fill="none" stroke="#1F325A" strokeWidth="1.2"/>
          <path d="M6 10V7a4 4 0 018 0v3" stroke="#1F325A" strokeWidth="1.2" strokeLinecap="round"/>
          <circle cx="10" cy="13.5" r="1" fill="#F1651A"/>
        </svg>
      </div>
      <div>
        <div className="marquee-company__name">{company.name}</div>
        <div className="marquee-company__sector">{company.sector}</div>
      </div>
    </div>
  );
}

export default function TrustedBy() {
  const doubled = [...companies, ...companies]; // duplicate for seamless loop

  return (
    <div className="marquee-section">
      <div className="marquee-section__header">
        <div className="marquee-section__label">
          Trusted By <span className="marquee-section__count">3,245+</span> Companies Across India
        </div>
      </div>

      <div className="marquee-track">
        <div className="marquee-inner">
          {doubled.map((c, i) => (
            <CompanyChip key={`${c.name}-${i}`} company={c} />
          ))}
        </div>
      </div>
    </div>
  );
}
