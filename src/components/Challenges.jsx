import SectionHeader from './SectionHeader.jsx'
import { challenges } from '../data/gameData.js'

function Challenges() {
  return (
    <section className="challenges section" id="challenges">
      <SectionHeader number="07" eyebrow="DEVELOPMENT PROCESS" title="CHALLENGES & SOLUTIONS" />

      <div className="challengeList">
        {challenges.map((item) => (
          <article className="challengeCard" key={item.number}>
            <div className="challengeTitle">
              <span>{item.number}</span>
              <h3>{item.title}</h3>
            </div>

            <div className="challengeColumns">
              <div>
                <small>CHALLENGE</small>
                <p>{item.challenge}</p>
              </div>
              <div>
                <small>SOLUTION</small>
                <p>{item.solution}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Challenges
