import { useEffect, useState } from "react";
import styles from "./Atlas.module.css";

export default function Overture() {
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
    const ranges = Array.from({ length: 5 }, (_, i) => {
      const image = new Image();
      image.src = "/range-" + i + ".webp";
      return image.decode();
    });
    let active = true;
    const wait = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));
    Promise.race([
      Promise.all([Promise.allSettled(ranges), wait(1350)]),
      wait(2900),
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
  return (
    <div className={styles.curtain} data-closed={closed}>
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
