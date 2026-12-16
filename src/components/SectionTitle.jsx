export default function SectionTitle({ eyebrow, title, text, centered = true }) {
  return <div className={`section-title ${centered ? "centered" : ""}`}><span>{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}