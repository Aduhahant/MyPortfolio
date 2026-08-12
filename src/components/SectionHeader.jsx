function SectionHeader({ number, eyebrow, title }) {
  return (
    <div className="sectionHeader">
      <span className="sectionNumber">{number}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
    </div>
  )
}

export default SectionHeader
