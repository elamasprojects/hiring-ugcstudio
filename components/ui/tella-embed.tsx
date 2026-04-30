"use client";

interface TellaEmbedProps {
  videoId: string;
  className?: string;
}

export function TellaEmbed({ videoId, className }: TellaEmbedProps) {
  const src = `https://www.tella.tv/video/${videoId}/embed?b=0&title=0&a=1&loop=1&t=0&muted=0&wt=0`;
  return (
    <div
      className={className}
      style={{
        position: "relative",
        paddingBottom: "56.25%",
        height: 0,
        overflow: "hidden",
        borderRadius: "0.75rem",
      }}
    >
      <iframe
        src={src}
        allow="autoplay; fullscreen"
        allowFullScreen
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          border: 0,
        }}
        title="Video de presentación de UGC Studio"
      />
    </div>
  );
}
