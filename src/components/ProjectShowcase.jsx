import SectionHeader from './SectionHeader.jsx'
import MediaSlot from './MediaSlot.jsx'
import { gameInfo, gameplayLoop } from '../data/gameData.js'

function Meta({ title, value }) {
  return (
    <div className="metaItem">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  )
}

function ProjectShowcase() {
  return (
    <section className="project section" id="robock">
      <SectionHeader number="03" eyebrow="FEATURED PROJECT" title="UNITY PROJECT" />

      <div className="projectTop">
        <div>
          <p className="projectKicker">{gameInfo.subtitle}</p>
          <h3>{gameInfo.title}</h3>
          <p className="projectDescription">{gameInfo.description}</p>

          <div className="projectActions">
            <a
              href={gameInfo.repository}
              target="_blank"
              rel="noreferrer"
              className="button primary"
            >
              PROJECT GITHUB ↗
            </a>
          </div>
        </div>

        <div className="projectMeta">
          <Meta title="ENGINE" value={gameInfo.engine} />
          <Meta title="LANGUAGE" value={gameInfo.language} />
          <Meta title="ROLE" value={gameInfo.role} />
          <Meta title="PROJECT" value={gameInfo.projectType} />
          <Meta title="DEVELOPMENT" value={gameInfo.period} />
          <Meta title="SCOPE" value={gameInfo.levels} />
        </div>
      </div>

      <div className="gameplayShowcase">
        <div className="gameplayShowcaseHeader">
          <span>GAMEPLAY</span>
          <strong>CORE GAME LOOP</strong>
        </div>

        <MediaSlot
          type="video"
          src={gameInfo.gameplayVideo}
          alt="ROBOCK gameplay showcase"
          controls
          autoPlay
          className="featuredMediaSlot"
        />

        <div className="gameplayLoop" aria-label="ROBOCK core gameplay loop">
          {gameplayLoop.map((step, index) => (
            <div className="gameplayLoopStep" key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectShowcase
