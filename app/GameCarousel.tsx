"use client";

import { useState, type TouchEvent } from "react";

type Video = { src: string; poster: string };

export default function GameCarousel({ title, images, video }: { title: string; images: string[]; video?: Video }) {
  /* When a trailer exists it is the first slide; the screenshots follow it. */
  const total = images.length + (video ? 1 : 0);
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const previous = () => setCurrent((current - 1 + total) % total);
  const next = () => setCurrent((current + 1) % total);
  const handleTouchEnd = (event: TouchEvent) => {
    if (touchStart === null) return;
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 45) distance > 0 ? previous() : next();
    setTouchStart(null);
  };
  const showVideo = Boolean(video) && current === 0;
  const imageIndex = current - (video ? 1 : 0);
  const slideName = (index: number) => (video && index === 0 ? `trailer de ${title}` : `imagem ${index + (video ? 0 : 1)} de ${title}`);

  return (
    <div className={`game-carousel${total > 8 ? " many-slides" : ""}`} aria-label={`Galeria de ${title}`}>
      <div className="carousel-frame" onTouchStart={(event) => setTouchStart(event.touches[0].clientX)} onTouchEnd={handleTouchEnd}>
        {showVideo && video ? (
          <video key="trailer" className="carousel-image carousel-video" src={video.src} poster={video.poster} controls playsInline preload="none" aria-label={`Trailer de ${title}`} />
        ) : (
          <img key={images[imageIndex]} className="carousel-image" src={images[imageIndex]} alt={`Captura ${imageIndex + 1} de ${title}`} loading="lazy" decoding="async" />
        )}
        {showVideo && <span className="carousel-tag">Trailer</span>}
        {!showVideo && <span className="carousel-count">{String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>}
      </div>
      <div className="carousel-controls">
        <button type="button" onClick={previous} aria-label={`Imagem anterior de ${title}`}>←</button>
        <div className="carousel-dots" aria-label={`Selecionar imagem de ${title}`}>{Array.from({ length: total }, (_, index) => <button type="button" className={index === current ? "active" : ""} aria-label={`Ver ${slideName(index)}`} aria-current={index === current ? "true" : undefined} onClick={() => setCurrent(index)} key={index}><span /></button>)}</div>
        <button type="button" onClick={next} aria-label={`Próxima imagem de ${title}`}>→</button>
      </div>
    </div>
  );
}
