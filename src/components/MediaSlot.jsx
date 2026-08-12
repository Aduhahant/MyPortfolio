import { useState } from 'react'

function MediaSlot({ type = 'image', src, alt = '', controls = false, autoPlay = false, className = '' }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`mediaSlot ${className}`}>
      <div className="mediaSlotEmpty" aria-hidden="true" />

      {type === 'video' ? (
        <video
          className={loaded ? 'mediaAsset isLoaded' : 'mediaAsset'}
          autoPlay={autoPlay}
          muted
          loop
          playsInline
          controls={controls}
          onLoadedData={() => setLoaded(true)}
          onError={() => setLoaded(false)}
          aria-label={alt}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <img
          className={loaded ? 'mediaAsset isLoaded' : 'mediaAsset'}
          src={src}
          alt={alt}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(false)}
        />
      )}
    </div>
  )
}

export default MediaSlot
