import SectionHeader from './SectionHeader.jsx'
import { softwareTools } from '../data/gameData.js'

function Software() {
  return (
    <section className="software section" id="software">
      <SectionHeader number="01" eyebrow="SOFTWARE & TOOLS" title="WHAT I USE" />

      <p className="sectionIntro">
        Core tools and technologies I use to build, test, and manage my Unity game project.
      </p>

      <div className="softwareGrid">
        {softwareTools.map((tool) => (
          <article className="softwareCard" key={tool.name}>
            <div className="softwareLogoWrap">
              <img src={tool.logo} alt={`${tool.name} logo`} loading="lazy" />
            </div>
            <div>
              <h3>{tool.name}</h3>
              <p>{tool.usage}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Software
