"use client";
import Image from "next/image";
import { useLang } from "@/lib/i18n";

/* ── Edit photos and link here ───────────────────────────────────────── */
const INSTAGRAM_URL = "https://www.instagram.com/warddstudio/";
// Every photo in /public/studiolife, in number order (1, 2, … 10, 11).
// The list is read from the folder when the site is built: add or delete a
// file there and the wall follows, no code to change. ("weak" = list only,
// the photos themselves are not bundled.)
const PHOTOS = require
  .context("../public/studiolife", false, /\.(jpe?g|png|webp|avif)$/i, "weak")
  .keys()
  .map((k) => k.replace(/^\.\//, ""))
  .filter((f, i, all) => all.indexOf(f) === i)
  .sort((a, b) => parseInt(a, 10) - parseInt(b, 10) || a.localeCompare(b))
  .map((f) => `/studiolife/${f}`);

const COLS = 4;
// At least 4 photos per column so each loop is taller than the wall (no empty gap
// with few photos); the list wraps around, so every column starts at a different photo.
const PER_COL = Math.max(4, Math.ceil(PHOTOS.length / COLS));
const columns = Array.from({ length: COLS }, (_, c) =>
  Array.from({ length: PER_COL }, (_, k) => PHOTOS[(c + k * COLS) % PHOTOS.length])
);

// Each column drifts at its own pace; odd columns move the other way.
const SPEEDS = [52, 64, 48, 60];

const StudioLife = () => {
  const { tr } = useLang();
  return (
    <section id="studio-life" className="container-wide section-y pt-0">
      <div className="relative overflow-hidden rounded-[28px] bg-[#0a0a0b] sm:rounded-[36px]">
        {/* Photo wall */}
        <div className="relative h-[460px] overflow-hidden sm:h-[540px] lg:h-[min(640px,82svh)]">
          <div className="grid h-full grid-cols-2 gap-3 px-3 sm:gap-4 sm:px-4 md:grid-cols-4">
            {columns.map((col, c) => (
              <div key={c} className={`relative h-full overflow-hidden ${c > 1 ? "hidden md:block" : ""}`}>
                <div
                  className="studio-col flex flex-col"
                  style={{
                    animationDuration: `${SPEEDS[c]}s`,
                    animationDirection: c % 2 ? "reverse" : "normal",
                  }}
                >
                  {[...col, ...col].map((src, i) => (
                    <div key={`${src}-${i}`} className="shrink-0 pb-3 sm:pb-4">
                    <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-[#1a1a1d]">
                      <Image
                        src={src}
                        alt={tr("Session au studio Wardd", "جلسة في استوديو وارد")}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        aria-hidden={i >= col.length ? "true" : undefined}
                      />
                    </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Fades into the card at top and bottom */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0a0a0b] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#0a0a0b] from-[18%] via-[#0a0a0b]/75 to-transparent" />

        {/* Caption, sitting on the dark fade (no separator line) */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-5 px-6 pb-7 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:pb-9 lg:px-14 lg:pb-11">
            <h2 className="text-[clamp(2rem,3.6vw,3.4rem)] font-bold leading-none tracking-[-0.04em] text-white">
              {tr("Studio Life", "حياة الاستوديو")}
            </h2>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label="Instagram"
            className="cursor-target group inline-flex w-fit items-center gap-5 rounded-full bg-white py-2 pl-7 pr-2 text-[15px] font-medium text-ink transition-colors hover:bg-[#e9ecef]"
          >
            {tr("Voir sur Instagram", "شاهد على إنستغرام")}
            <span className="flex h-11 w-14 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:translate-x-1">
              <svg width="22" height="12" viewBox="0 0 22 12" fill="none" aria-hidden="true" className="rtl-flip">
                <path d="M1 6h19m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
        </div>
      </div>

      <style jsx>{`
        .studio-col {
          animation-name: studioScroll;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .studio-col:hover {
          animation-play-state: paused;
        }
        @keyframes studioScroll {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .studio-col {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default StudioLife;
