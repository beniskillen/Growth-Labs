"use client";

import { withAssetPath } from "../studio/paths";

export type GalleryItem = {
  src: string;
  alt: string;
};

export function MediaGallery({
  items,
  title = "From the room",
}: {
  items: readonly GalleryItem[];
  title?: string;
}) {
  if (!items.length) return null;

  return (
    <section className="section offer-section work-gallery-section">
      <div className="work-gallery-head">
        <span className="card-code">ASSETS</span>
        <h2>{title}</h2>
      </div>
      <div className="work-gallery">
        {items.map((item, index) => (
          <figure
            className={`work-gallery-item${index === 0 ? " is-feature" : ""}`}
            key={item.src}
          >
            <img src={withAssetPath(item.src)} alt={item.alt} loading="lazy" />
          </figure>
        ))}
      </div>
    </section>
  );
}
