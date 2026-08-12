import SectionHeader from './SectionHeader.jsx'
import MediaSlot from './MediaSlot.jsx'
import { levels } from '../data/gameData.js'

function LevelShowcase() {
  return (
    <section className="levels section" id="levels">
      <SectionHeader number="08" eyebrow="LEVEL SHOWCASE" title="FOUR PLAYABLE LEVELS" />

      <div className="levelsGrid">
        {levels.map((level) => (
          <article className="levelCard" key={level.number}>
            <MediaSlot
              type="video"
              src={level.video}
              alt={`${level.title} gameplay video`}
              controls
              className="levelMediaSlot"
            />
            <div className="levelCardFooter">
              <span>{level.number}</span>
              <h3>{level.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default LevelShowcase
