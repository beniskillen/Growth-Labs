"use client";

const CLIPS = [
  {
    id: "wdT2-MivGiM",
    title: "2025 Full Tour After Movie",
    poster: "/work/juicy/ugc/yt-wdT2-MivGiM.jpg",
  },
  {
    id: "wsKKVhzM2dY",
    title: "2025 Sydney After Movie",
    poster: "/work/juicy/ugc/yt-wsKKVhzM2dY.jpg",
  },
  {
    id: "Btt_OUu3sWQ",
    title: "2025 Gold Coast After Movie",
    poster: "/work/juicy/ugc/yt-Btt_OUu3sWQ.jpg",
  },
  {
    id: "H_ORu9ubzy8",
    title: "2024 Sydney After Movie",
    poster: "/work/juicy/ugc/yt-H_ORu9ubzy8.jpg",
  },
  {
    id: "_8CJiE9jj0s",
    title: "2025 Perth After Movie",
    poster: "/work/juicy/ugc/yt-_8CJiE9jj0s.jpg",
  },
  {
    id: "jpE_quIUts8",
    title: "UGC — Ludacris, Gold Coast",
    poster: "/work/juicy/ugc/yt-jpE_quIUts8.jpg",
  },
] as const;

export function JuicyUgcEmbeds() {
  return (
    <div className="juicy-ugc-grid">
      {CLIPS.map((clip) => (
        <figure key={clip.id} className="juicy-ugc-card">
          <div className="juicy-ugc-frame">
            <iframe
              src={`https://www.youtube.com/embed/${clip.id}?rel=0`}
              title={clip.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <figcaption>{clip.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}
