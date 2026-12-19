import { useEffect, useRef } from "react";

const BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

type Item = { src: string; wide?: boolean };

const ITEMS: Item[] = [
  { src: `${BASE}/photoshop/photoshop-plain.svg` },
  { src: `${BASE}/illustrator/illustrator-plain.svg` },
  { src: `${BASE}/python/python-original.svg` },
  { src: `${BASE}/figma/figma-original.svg` },
  { src: `${BASE}/wordpress/wordpress-original.svg` },
  { src: `${BASE}/react/react-original.svg` },
  { src: `${BASE}/nodejs/nodejs-original-wordmark.svg`, wide: true },
  { src: `${BASE}/mongodb/mongodb-original-wordmark.svg`, wide: true },
  { src: `${BASE}/javascript/javascript-original.svg` },
  { src: `${BASE}/html5/html5-original.svg` },
  { src: `${BASE}/css3/css3-original.svg` },
  { src: `${BASE}/typescript/typescript-original.svg` },
];

const TOTAL = 48; // 12 icons x 4 baar repeat
const STEP = 360 / TOTAL;
const AUTO_SPEED = 6; // degrees per second (zyada = tez)

export default function TechArc() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let angle = 0;
    let last = performance.now();
    let paused = false;
    let raf = 0;

    const animate = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!paused) angle += AUTO_SPEED * dt;
      if (ringRef.current) {
        ringRef.current.style.transform = `rotate(${angle}deg)`;
      }
      raf = requestAnimationFrame(animate);
    };

    const el = ringRef.current?.parentElement;
    const pause = () => (paused = true);
    const resume = () => (paused = false);
    el?.addEventListener("mouseenter", pause);
    el?.addEventListener("mouseleave", resume);
    raf = requestAnimationFrame(animate);

    return () => {
      el?.removeEventListener("mouseenter", pause);
      el?.removeEventListener("mouseleave", resume);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="arc-wrap">
      <div className="arc-ring" ref={ringRef}>
        {Array.from({ length: TOTAL }).map((_, i) => {
          const item = ITEMS[i % ITEMS.length];
          return (
            <div
              key={i}
              className="arc-slot"
              style={{
                transform: `rotate(${i * STEP}deg) translateY(calc(var(--R) * -1))`,
              }}
            >
              <div className={`arc-icon${item.wide ? " wide" : ""}`}>
                <img src={item.src} alt="" loading="lazy" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}