import { profile } from '../data/gameData.js'

function Detail({ label, children }) {
  return (
    <div className="profileDetail">
      <span>{label}</span>
      <strong>{children}</strong>
    </div>
  )
}

function AboutMe() {
  return (
    <section className="aboutHero section" id="about">
      <div className="heroGrid" aria-hidden="true" />
      <div className="heroGlow" aria-hidden="true" />

      <div className="aboutHeroIntro">
        <p className="heroLabel">ABOUT ME</p>
        <p className="heroRole">{profile.shortHeadline}</p>

        <h1>
          LÊ HOÀNG
          <br />
          <span>ANH.</span>
        </h1>

        <p className="aboutLead">{profile.about}</p>
        <p className="aboutObjective">{profile.objective}</p>

        <div className="heroButtons">
          <a href="#robock" className="button primary">
            VIEW GAME PROJECT
          </a>
        </div>
      </div>

      <aside className="profilePanel" aria-label="Personal information">
        <div className="profilePhotoFrame">
          <img
            src="/assets/images/profile.png"
            alt="Lê Hoàng Anh profile"
            className="profilePhoto"
          />
        </div>

        <div className="profilePanelTop">
          <span className="availabilityDot" aria-hidden="true" />
          <div>
            <small>CURRENT TARGET</small>
            <strong>{profile.headline}</strong>
          </div>
        </div>

        <div className="profileDetailsGrid">
          <Detail label="EDUCATION">{profile.education}</Detail>
          <Detail label="STUDY PERIOD">{profile.studyPeriod}</Detail>
          <Detail label="LOCATION">{profile.location}</Detail>
          <Detail label="CERTIFICATION">{profile.certification}</Detail>
          <Detail label="PHONE">
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          </Detail>
          <Detail label="EMAIL">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </Detail>
        </div>

        <a className="profileGithub" href={profile.github} target="_blank" rel="noreferrer">
          github.com/Aduhahant ↗
        </a>
      </aside>

      <div className="scrollText">SCROLL TO EXPLORE ↓</div>
    </section>
  )
}

export default AboutMe
