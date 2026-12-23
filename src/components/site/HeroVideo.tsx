import { useEffect, useRef, useState } from "react";

type HeroVideoProps = {
  src: string;
  poster: string;
  children?: React.ReactNode;
  className?: string;
};

export function HeroVideo({ src, poster, children, className }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReduced) {
      setShowVideo(true);
    }
  }, []);

  useEffect(() => {
    if (showVideo && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [showVideo]);

  return (
    <section className="relative isolate min-h-[100dvh] w-full overflow-hidden bg-ink">
      {showVideo ? (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          poster={poster}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <img
          src={poster}
          alt=""
          role="presentation"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,58,73,0.38)_0%,rgba(7,58,73,0.06)_32%,rgba(7,58,73,0.1)_58%,rgba(7,58,73,0.62)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[42%] bg-[linear-gradient(90deg,rgba(7,58,73,0.45)_0%,rgba(7,58,73,0.12)_55%,transparent_100%)]"
      />

      {children && (
        <div
          className={
            className ??
            "relative z-10 flex min-h-[100dvh] flex-col justify-end px-6 pb-12 pt-28 md:px-10 md:pb-16"
          }
        >
          {children}
        </div>
      )}
    </section>
  );
}
