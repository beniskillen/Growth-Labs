"use client";

import { withAssetPath } from "../studio/paths";

export function HeroMedia({
  video,
  image,
  poster,
  alt,
  kicker,
  stat,
  label,
  caption,
  variant = "panel",
}: {
  video?: string;
  image?: string;
  poster?: string;
  alt?: string;
  kicker?: string;
  stat?: string;
  label?: string;
  caption?: string;
  variant?: "panel" | "backdrop";
}) {
  const videoSrc = video ? withAssetPath(video) : undefined;
  const imageSrc = image ? withAssetPath(image) : undefined;
  const posterSrc = poster ? withAssetPath(poster) : undefined;

  if (variant === "backdrop" && videoSrc) {
    return (
      <div className="work-hero-video work-hero-video-backdrop">
        <video
          src={videoSrc}
          poster={posterSrc || imageSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="work-hero-video-shade" aria-hidden="true" />
      </div>
    );
  }

  return (
    <figure className={`work-hero-media${videoSrc ? " work-hero-media-video" : " work-hero-panel"}`}>
      {videoSrc ? (
        <div className="work-hero-video">
          <video
            src={videoSrc}
            poster={posterSrc || imageSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={alt || "Case study hero video"}
          />
          <div className="work-hero-video-shade" aria-hidden="true" />
          {(kicker || stat || label) && (
            <div className="work-hero-video-stat">
              {kicker ? <span>{kicker}</span> : null}
              {stat ? <strong>{stat}</strong> : null}
              {label ? <p>{label}</p> : null}
            </div>
          )}
        </div>
      ) : imageSrc ? (
        <img src={imageSrc} alt={alt || ""} />
      ) : (
        <div>
          {kicker ? <span>{kicker}</span> : null}
          {stat ? <strong>{stat}</strong> : null}
          {label ? <p>{label}</p> : null}
        </div>
      )}
      {caption ? (
        <figcaption>
          <span>{caption}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}
