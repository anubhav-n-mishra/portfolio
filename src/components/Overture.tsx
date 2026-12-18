import { useEffect, useState } from "react";
import styles from "./Atlas.module.css";

export default function Overture() {
  const [done,setDone] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    const close = () => setClosed(true);
    if (
      location.hash ||
      scrollY ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const frame = requestAnimationFrame(close);
      return () => cancelAnimationFrame(frame);
    }
    const ranges = ["/night.jpg", "/totality.jpg"].map((src) => {
      const image = new Image();
      image.src = src;
      return image.decode();
    });
    let active = true;
    const wait = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));
    Promise.race([
      Promise.allSettled(ranges),
      wait(800),
    ]).then(() => {
      if (active) close();
    });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Tab") close();
    };
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", close, { once: true });
    return () => {
      active = false;
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", close);
    };
  }, []);
  if (done) return null;
  return (
    <div onAnimationEnd={e=>{if(closed && e.target===e.currentTarget)setDone(true)}} className={styles.curtain} data-closed={closed}>
      <div className={styles.dial}>
        <svg viewBox="0 0 260 260" aria-hidden="true">
          {Array.from({ length: 60 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 6} 130 130)`}
              d={"M130 7v" + (i % 5 === 0 ? 16 : 6)}
              stroke="currentColor"
              style={{ animationDelay: i * 16 + "ms" }}
            />
          ))}
          <path
            d="M13 130H247M130 13V247"
            stroke="currentColor"
            opacity=".35"
          />
        </svg>
        <div />
        <strong>AM</strong>
      </div>
      <small>Loading landscape</small>
      <button type="button" disabled={closed} onClick={() => setClosed(true)}>
        Skip intro ↗
      </button>
    </div>
  );
}
