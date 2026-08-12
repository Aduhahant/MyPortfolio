import { useState } from 'react'
import SectionHeader from './SectionHeader.jsx'
import MediaSlot from './MediaSlot.jsx'
import { mechanics } from '../data/gameData.js'

function ScreenshotGallery({ images, title }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const showPrevious = () => {
    setCurrentIndex((current) => (current - 1 + images.length) % images.length)
  }

  const showNext = () => {
    setCurrentIndex((current) => (current + 1) % images.length)
  }

  const currentImage = images[currentIndex]

  return (
    <div className="screenshotGallery">
      <MediaSlot src={currentImage.src} alt={currentImage.alt} className="galleryMediaSlot" />

      <button
        type="button"
        className="galleryArrow galleryArrowLeft"
        onClick={showPrevious}
        aria-label={`Show previous ${title} screenshot`}
      >
        &lt;
      </button>

      <button
        type="button"
        className="galleryArrow galleryArrowRight"
        onClick={showNext}
        aria-label={`Show next ${title} screenshot`}
      >
        &gt;
      </button>

      <div className="galleryStatus" aria-live="polite">
        <strong>{currentImage.label}</strong>
        <span>
          {currentIndex + 1} / {images.length}
        </span>
      </div>
    </div>
  )
}

function MechanicCard({ mechanic }) {
  return (
    <article className="mechanicCard">
      <div className="mechanicMedia">
        {mechanic.mediaType === 'gallery' ? (
          <ScreenshotGallery images={mechanic.images} title={mechanic.title} />
        ) : (
          <MediaSlot
            type="video"
            src={mechanic.video}
            alt={`${mechanic.title} gameplay demo`}
            autoPlay
            className="mechanicMediaSlot"
          />
        )}
        <div className="mediaScanline" aria-hidden="true" />
      </div>

      <div className="mechanicContent">
        <span className="mechanicNumber">{mechanic.number}</span>
        <h3>{mechanic.title}</h3>
        <p>{mechanic.description}</p>

        <div className="mechanicFacts">
          <div>
            <span>IMPLEMENTATION</span>
            <strong>{mechanic.implementation}</strong>
          </div>
          <div>
            <span>PURPOSE</span>
            <strong>{mechanic.purpose}</strong>
          </div>
        </div>

        <div className="tags">
          {mechanic.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

function Mechanics() {
  return (
    <section className="mechanics section" id="mechanics">
      <SectionHeader number="04" eyebrow="CORE GAMEPLAY SYSTEMS" title="MECHANICS" />

      <div className="sectionIntro">
        Each mechanic is presented as a small technical case study: what it does, how it is
        implemented, and why it exists in the traversal loop.
      </div>

      <div className="mechanicsGrid">
        {mechanics.map((mechanic) => (
          <MechanicCard key={mechanic.id} mechanic={mechanic} />
        ))}
      </div>
    </section>
  )
}

export default Mechanics
