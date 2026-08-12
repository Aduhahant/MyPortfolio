import SectionHeader from './SectionHeader.jsx'
import { skillGroups } from '../data/gameData.js'

function Skills() {
  return (
    <section className="skillsSection section" id="skills">
      <SectionHeader number="02" eyebrow="TECHNICAL PROFILE" title="SKILLS" />

      <div className="skillsGrid">
        {skillGroups.map((group) => (
          <article className="skillCard" key={group.title}>
            <div className="skillCardHeader">
              <h3>{group.title}</h3>
              <span>{group.level}</span>
            </div>

            <div className="skillPills">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
