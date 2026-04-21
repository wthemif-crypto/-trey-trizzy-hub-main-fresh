'use client'

export function SpotifyArtistEmbed() {
  return (
    <div className="w-full overflow-hidden rounded-2xl">
      <iframe
        data-testid="embed-iframe"
        style={{ borderRadius: '12px' }}
        src="https://open.spotify.com/embed/artist/4tb0LivtE8bhyWV0eBkaiq?utm_source=generator"
        width="100%"
        height="352"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      />
    </div>
  )
}
