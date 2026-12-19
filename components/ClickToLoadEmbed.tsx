"use client"

import { useState } from "react"

/**
 * Third-party embeds that contact YouTube or Google only after the visitor clicks. This site has no
 * cookie banner, so nothing outside it loads until the visitor asks for it.
 */

export function ClickToPlayVideo({ videoId, title, poster }: { videoId: string; title: string; poster: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#252932]">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 h-full w-full cursor-pointer"
          >
            <img src={poster} alt="" className="h-full w-full object-cover" loading="lazy" />
            <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#0A50EC] shadow-lg transition-colors group-hover:bg-[#252932]">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 h-9 w-9 fill-white">
                <path d="M7 4v16l13-8z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 text-sm text-[#424959]">
        The video plays from YouTube once you press play. You can also{" "}
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0A50EC] underline"
        >
          open it on YouTube
        </a>
        .
      </p>
    </div>
  )
}

export function ClickToLoadMap({ src, name }: { src: string; name: string }) {
  const [shown, setShown] = useState(false)

  return (
    <div className="relative min-h-[300px] overflow-hidden rounded-xl bg-[#F2F8FF]">
      {shown ? (
        <iframe
          src={src}
          title={`Map of ${name}`}
          className="absolute inset-0 h-full w-full border-0"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <p className="text-sm text-[#424959]">The map loads from Google Maps when you ask for it.</p>
          <button
            type="button"
            onClick={() => setShown(true)}
            className="min-h-11 cursor-pointer rounded-full bg-[#0A50EC] px-6 font-semibold text-white"
          >
            Show map
          </button>
        </div>
      )}
    </div>
  )
}
