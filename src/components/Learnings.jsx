import SectionHeader from './SectionHeader.jsx'
import { learnings } from '../data/gameData.js'

function Learnings() {
  return (
    <section className="learnings section" id="learnings">
      <SectionHeader number="10" eyebrow="PROJECT RETROSPECTIVE" title="WHAT I LEARNED" />

      <div className="learningGrid">
        {learnings.map((item) => (
          <article className="learningCard" key={item.number}>
            <span>{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Learnings
