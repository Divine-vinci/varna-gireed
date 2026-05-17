/**
 * Varna Health — Video Testimonials (Lite YouTube Embed)
 *
 * Drop in as: components/VideoTestimonials.tsx
 *
 * Strategy: Shows lightweight thumbnail + play button until clicked.
 * Only loads the full YouTube iframe (~500KB) when user clicks play.
 * This pattern is ~10× faster than plain iframe embeds and critical
 * for Nigerian 3G mobile paid traffic.
 *
 * Zero dependencies. Uses YouTube's free thumbnail CDN.
 *
 * Usage in app/page.tsx:
 *
 *   import VideoTestimonials from "@/components/VideoTestimonials";
 *
 *   const videos = [
 *     { id: "5lQAHeCVlj8", caption: "Mr Audu's experience", sublabel: "Real customer story" },
 *     { id: "txl8Xk7GLc4", caption: "A customer's experience", sublabel: "Real customer story" },
 *     { id: "25ptYA9Gh00", caption: "Another customer's story", sublabel: "Real customer story" },
 *   ];
 *
 *   <VideoTestimonials videos={videos} />
 */
"use client";

import { useState } from "react";

interface Video {
  id: string;             // YouTube video ID (the part after youtube.com/embed/)
  caption: string;        // Our own caption (e.g. "Mr Audu's experience")
  sublabel?: string;      // Optional smaller text below caption
}

interface Props {
  videos: Video[];
}

export default function VideoTestimonials({ videos }: Props) {
  if (!videos?.length) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
      {videos.map((v) => (
        <VideoCard key={v.id} video={v} />
      ))}
    </div>
  );
}

function VideoCard({ video }: { video: Video }) {
  const [loaded, setLoaded] = useState(false);

  // YouTube thumbnail CDN — hqdefault is 480x360, available for every video, no auth
  const thumb = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;

  // Use youtube-nocookie.com for privacy + no tracking cookies until play
  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`;

  return (
    <div className="bg-surface border border-border rounded-card-lg overflow-hidden">
      {/* Player area — 16:9 aspect ratio */}
      <div className="relative aspect-video bg-black">
        {loaded ? (
          <iframe
            src={embedUrl}
            title={video.caption}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setLoaded(true)}
            className="absolute inset-0 group focus:outline-none focus:ring-2 focus:ring-cta focus:ring-offset-2"
            aria-label={`Play: ${video.caption}`}
          >
            {/* Thumbnail */}
            <img
              src={thumb}
              alt={video.caption}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            {/* Soft dim overlay so the play button reads cleanly */}
            <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors duration-hover" />
            {/* Play icon — amber-tinted, scales on hover */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center shadow-lift-md group-hover:scale-105 transition-transform duration-hover ease-out-expo">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-cta ml-1">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
            {/* "Tap to play" microcopy bottom-left */}
            <div className="absolute bottom-2 left-3 text-white text-[11px] font-medium drop-shadow-md">
              Tap to play
            </div>
          </button>
        )}
      </div>

      {/* Caption */}
      <div className="p-4">
        <div className="font-semibold text-ink text-sm leading-snug">{video.caption}</div>
        {video.sublabel && (
          <div className="text-ink-tertiary text-xs mt-1">{video.sublabel}</div>
        )}
      </div>
    </div>
  );
}
