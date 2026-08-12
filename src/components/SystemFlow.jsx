import SectionHeader from './SectionHeader.jsx'
import { systemNodes } from '../data/gameData.js'

function SystemFlow() {
  return (
    <section className="systemFlow section" id="architecture">
      <SectionHeader number="05" eyebrow="HOW IT WORKS" title="TRAVERSAL FLOW" />

      <div className="systemFlowIntro">
        <div>
          <p className="eyebrow">SYSTEM RESPONSIBILITY</p>
          <h3>ONE PLAYER, MULTIPLE SYSTEMS.</h3>
        </div>
        <p>
          ROBOCK separates input, normal movement, grappling, camera feedback, and game-state
          handling so each system has a clear responsibility while still sharing the same player.
        </p>
      </div>

      <div className="flowDiagram" aria-label="ROBOCK traversal system flow diagram">
        {systemNodes.map((node, index) => (
          <div className="flowDiagramStep" key={node.title}>
            <article className="flowDiagramNode">
              <span className="flowDiagramNumber">{String(index + 1).padStart(2, '0')}</span>
              <h3>{node.title}</h3>
              <p>{node.detail}</p>
            </article>
            {index < systemNodes.length - 1 && (
              <div className="flowDiagramArrow" aria-hidden="true">
                <span>→</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default SystemFlow
