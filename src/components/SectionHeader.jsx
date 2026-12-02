import Reveal from './Reveal.jsx';

export default function SectionHeader({ index, label, title, lead }) {
  return (
    <Reveal as="header" className="section-head">
      <div className="section-head__meta">
        <span className="section-head__index">{index}</span>
        <span className="section-head__label">{label}</span>
      </div>
      <div>
        <h2 className="section-title">{title}</h2>
        {lead && <p className="section-lead">{lead}</p>}
      </div>
    </Reveal>
  );
}
