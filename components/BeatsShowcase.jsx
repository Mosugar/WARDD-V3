"use client";
import { useEffect, useRef, useState } from "react";
import BlurText from "@/components/ui/BlurText";
import { useLang } from "@/lib/i18n";
import { BEATS } from "@/data/beats";

/*
  "Nos beats": the studio's instrumentals, playable on the page.
  The list lives in data/beats.js; the section is hidden while it is empty.
  One beat plays at a time; "Demander ce beat" opens WhatsApp with a ready message.
*/

const WHATSAPP = "212617869001";
const pad = (n) => String(n).padStart(2, "0");
const clock = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}` : "–:––");

const PlayIcon = ({ playing }) =>
  playing ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ms-0.5">
      <path d="M7 4.8v14.4a.8.8 0 0 0 1.2.7l11.6-7.2a.8.8 0 0 0 0-1.4L8.2 4.1A.8.8 0 0 0 7 4.8z" />
    </svg>
  );

const BeatsShowcase = () => {
  const { tr, isAr } = useLang();
  const audioRef = useRef(null);
  const [genre, setGenre] = useState("all");
  const [current, setCurrent] = useState(-1); // index in BEATS
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState({ at: 0, total: NaN });

  // Stop the music if the section unmounts (language switch, navigation)
  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  if (!BEATS.length) return null;

  const genres = ["all", ...new Set(BEATS.map((b) => b.genre).filter(Boolean))];
  const shown = BEATS.map((b, i) => ({ ...b, i })).filter((b) => genre === "all" || b.genre === genre);

  const toggle = (i) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (i === current) {
      if (audio.paused) audio.play().catch(() => setPlaying(false));
      else audio.pause();
      return;
    }
    setCurrent(i);
    setTime({ at: 0, total: NaN });
    audio.src = BEATS[i].file;
    audio.play().catch(() => setPlaying(false));
  };

  const seek = (e) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = isAr ? r.right - e.clientX : e.clientX - r.left;
    audio.currentTime = Math.min(Math.max(x / r.width, 0), 1) * audio.duration;
  };

  // "1500 DH" reads backwards in Arabic text: show "1500 درهم" there
  const price = (b) => (b.price ? (isAr ? b.price.replace(/\bDH\b/, "درهم") : b.price) : tr("Prix sur demande", "السعر عند الطلب"));

  const ask = (b) =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      tr(`Salut Wardd, le beat « ${b.title} » (${b.producer}) m'intéresse.`, `السلام Wardd، أنا مهتم بالإيقاع « ${b.title} » (${b.producer}).`)
    )}`;

  return (
    <section id="beats" className="container-x section-y pt-0">
      {/* No top padding: Sons (above) already brings its bottom padding */}
      {/* Heading */}
      <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="label">{tr("Beatmaking", "صناعة الإيقاعات")}</span>
          <h2 className="mt-5 text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] tracking-display">
            <BlurText
              key={isAr ? "ar" : "fr"}
              text={tr("Nos beats", "إيقاعاتنا")}
              delay={90}
              stepDuration={0.35}
              direction="bottom"
              blur={10}
              distance={28}
              color="#0a0a0a"
            />
          </h2>
        </div>
        <p className="max-w-[36ch] text-[15px] leading-relaxed sm:text-base lg:text-end">
          {tr(
            "Des instrus produits au studio. Écoute, et demande-nous celui qui te parle.",
            "إيقاعات من إنتاج الاستوديو. استمع واطلب منا الذي يعجبك."
          )}
        </p>
      </div>

      {/* Genre filter (only when there is more than one genre) */}
      {genres.length > 2 && (
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label={tr("Filtrer par style", "التصفية حسب النمط")}>
          {genres.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenre(g)}
              aria-pressed={genre === g}
              className={`cursor-target rounded-full border px-4 py-2 text-[13px] transition-colors ${
                genre === g ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink"
              }`}
            >
              {g === "all" ? tr("Tous", "الكل") : g}
            </button>
          ))}
        </div>
      )}

      {/* List */}
      <ul className="overflow-hidden rounded-media border border-line">
        {shown.map((b) => {
          const isCurrent = b.i === current;
          const isPlaying = isCurrent && playing;
          const meta = [b.genre, b.bpm && `${b.bpm} BPM`, b.key].filter(Boolean).join(" · ");
          const progress = isCurrent && time.total > 0 ? time.at / time.total : 0;
          return (
            <li key={b.file} className={`border-b border-line last:border-b-0 ${isCurrent ? "bg-surface" : "bg-paper"}`}>
              <div className="flex items-center gap-4 p-4 sm:gap-6 sm:p-5">
                <button
                  type="button"
                  onClick={() => toggle(b.i)}
                  aria-label={`${isPlaying ? tr("Pause", "إيقاف") : tr("Écouter", "استمع")} : ${b.title}`}
                  data-cursor-label={isPlaying ? tr("Pause", "إيقاف") : tr("Écouter", "استمع")}
                  className={`cursor-target grid h-12 w-12 shrink-0 place-items-center rounded-full transition-colors ${
                    isPlaying ? "bg-[#0dff88] text-ink" : "bg-ink text-white hover:bg-[#262626]"
                  }`}
                >
                  <PlayIcon playing={isPlaying} />
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <span className="text-[1.1rem] font-bold leading-tight tracking-[-0.02em] text-ink">{b.title}</span>
                    <span className="text-[13px] text-muted">{b.producer}</span>
                  </div>
                  {meta && <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.04em] text-subtle">{meta}</div>}
                  <div className="mt-1 text-[13px] font-semibold text-ink sm:hidden">{price(b)}</div>
                  {isCurrent && (
                    <div className="mt-3 flex items-center gap-3">
                      <div
                        onClick={seek}
                        className="relative h-1.5 flex-1 cursor-pointer rounded-full bg-line"
                        role="presentation"
                      >
                        <div
                          className={`absolute inset-y-0 rounded-full bg-ink ${isAr ? "right-0" : "left-0"}`}
                          style={{ width: `${progress * 100}%` }}
                        />
                      </div>
                      <span dir="ltr" className="shrink-0 font-mono text-[11px] text-muted">
                        {clock(time.at)} / {clock(time.total)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="hidden shrink-0 text-end sm:block">
                  <div className="text-[15px] font-semibold text-ink">{price(b)}</div>
                </div>
                <a
                  href={ask(b)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="WhatsApp"
                  className="btn-ghost cursor-target !h-10 shrink-0 !px-4 text-[13px]"
                >
                  <span className="hidden sm:inline">{tr("Demander ce beat", "اطلب هذا الإيقاع")}</span>
                  <span className="sm:hidden">{tr("Demander", "اطلب")}</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Single shared player */}
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime({ at: e.currentTarget.currentTime, total: e.currentTarget.duration })}
        onLoadedMetadata={(e) => {
          const total = e.currentTarget.duration; // read now: currentTarget is gone when the updater runs
          setTime((t) => ({ ...t, total }));
        }}
      />
    </section>
  );
};

export default BeatsShowcase;
