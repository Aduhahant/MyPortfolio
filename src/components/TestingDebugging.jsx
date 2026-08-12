import SectionHeader from './SectionHeader.jsx'
import { testingAreas } from '../data/gameData.js'

function TestingDebugging() {
  return (
    <section className="testing section" id="testing">
      <SectionHeader number="09" eyebrow="QUALITY & ITERATION" title="TESTING & DEBUGGING" />

      <div className="testingIntro">
        <h3>BUILD → PLAY → FIND THE EDGE CASE → FIX → RETEST.</h3>
      </div>

      <div className="testingGrid">
        {testingAreas.map((area) => (
          <article className="testingCard" key={area.number}>
            <span className="bigNumber">{area.number}</span>
            <h3>{area.title}</h3>
            <div>
              {area.items.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TestingDebugging
