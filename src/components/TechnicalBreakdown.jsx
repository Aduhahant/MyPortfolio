import SectionHeader from './SectionHeader.jsx'
import { codeHighlights } from '../data/gameData.js'

const scriptsSource = 'https://github.com/Aduhahant/FGU_Project/tree/main/Assets/Scripts'

function TechnicalBreakdown() {
  return (
    <section className="technicalBreakdown section" id="technical">
      <SectionHeader number="06" eyebrow="TECHNICAL BREAKDOWN" title="SOME CODES & LOGIC" />

      <div className="technicalActions">
        <a href={scriptsSource} target="_blank" rel="noreferrer" className="button secondary">
          VIEW FULL SOURCE ↗
        </a>
      </div>

      <div className="codeGrid">
        {codeHighlights.map((item) => (
          <article className="codeCard" key={item.number}>
            <div className="codeCardHead">
              <span>{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <small>{item.file}</small>
              </div>
            </div>

            <p>{item.description}</p>
            <pre>
              <code>{item.code}</code>
            </pre>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TechnicalBreakdown
