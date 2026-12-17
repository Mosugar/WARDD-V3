"use client";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { SESSION_RECAP } from "@/data/sessionRecap";

/*
  Session Recap — the "Sess rec." video included in the Pro and Premium packs,
  shown under the tickets. Everything is set in data/sessionRecap.js.
  • video set  → it plays right here, in the frame, with the cover as poster
  • only reelUrl → the cover opens the Reel on Instagram (new tab). Instagram's
    own embed is not used: it draws a "View more on Instagram" bar over the video.
  Nothing is rendered while neither is set.
*/

// "https://www.instagram.com/<user>/reel/<code>/?igsh=..." → "https://www.instagram.com/reel/<code>/"
export const reelPageUrl = (url = "") => {
  const m = String(url).match(/instagram\.com\/(?:[^/?#]+\/)?(?:reels?|p)\/([A-Za-z0-9_-]+)/i);
  return m ? `https://www.instagram.com/reel/${m[1]}/` : "";
};

export const hasSessionRecap = () => !!(SESSION_RECAP.video || reelPageUrl(SESSION_RECAP.reelUrl));

const SessionRecap = () => {
  const { tr } = useLang();
  const [playing, setPlaying] = useState(false);
  const pageUrl = reelPageUrl(SESSION_RECAP.reelUrl);
  const { video, poster } = SESSION_RECAP;

  if (!video && !pageUrl) return null;

  const title = "Goudi Session Recap — Rachid Goudi";

  // Cover shown before playing (a button when the video is on the site, a link to Instagram otherwise)
  const cover = (
    <>
      {poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={poster}
          alt=""
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <span
          className="absolute inset-0"
          style={{ background: "radial-gradient(120% 70% at 80% 0%, rgba(13,255,136,0.28) 0%, rgba(13,255,136,0) 60%), #0a0a0a" }}
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-black/20" />
      <span dir="ltr" className="absolute start-5 top-5 rounded-full bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-white backdrop-blur-md">
        Sess rec.
      </span>
      <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1">
          <path d="M7 4.8v14.4a.8.8 0 0 0 1.2.7l11.6-7.2a.8.8 0 0 0 0-1.4L8.2 4.1A.8.8 0 0 0 7 4.8z" />
        </svg>
      </span>
      <span className="absolute inset-x-5 bottom-5 text-white">
        <span className="block text-[1.3rem] font-medium leading-tight tracking-heading">Goudi Session Recap</span>
        <span className="mt-1 block text-[13px] text-white/70">Rachid Goudi</span>
      </span>
    </>
  );
  const coverCls = "cursor-target group absolute inset-0 block h-full w-full overflow-hidden text-start";

  return (
    <div
      id="session-recap"
      className="mt-24 grid scroll-mt-28 items-center gap-10 rounded-[30px] bg-surface p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:mt-32 lg:gap-16 lg:p-14"
    >
      {/* Text */}
      <div>
        <span className="label">{tr("Inclus dans Pro et Premium", "مشمول في برو وبريميوم")}</span>
        <h3 className="mt-5 text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[0.98] tracking-display text-ink">Session Recap</h3>
        <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed sm:text-base">
          {tr(
            "Une vidéo courte et dynamique qui retrace ton passage au studio : l'enregistrement, les échanges avec l'équipe, l'ambiance et les coulisses de la session.",
            "فيديو قصير وحيوي يلخص مرورك بالاستوديو: التسجيل، التبادل مع الفريق، الأجواء وكواليس الجلسة."
          )}
        </p>
        <p className="mt-6 text-[14px] text-ink">
          <span className="text-muted">{tr("Exemple :", "مثال:")}</span> Rachid Goudi — Goudi Session Recap
        </p>
        {pageUrl && (
        <a
          href={pageUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor-label="Instagram"
          className="btn-ghost cursor-target mt-8 !h-11 !px-5 text-[14px]"
        >
          {tr("Voir sur Instagram", "شاهد على إنستغرام")}
          <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="rtl-flip">
            <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        )}
      </div>

      {/* Vertical 9:16 frame */}
      <div className="mx-auto w-full max-w-[340px]">
        <div className="media relative aspect-[9/16] bg-ink shadow-[0_40px_70px_-40px_rgba(10,10,10,0.55)]">
          {video && playing ? (
            <video
              src={video}
              poster={poster || undefined}
              controls
              autoPlay
              playsInline
              preload="none"
              className="absolute inset-0 h-full w-full bg-ink object-contain"
            >
              {title}
            </video>
          ) : video ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`${tr("Lire", "تشغيل")} : ${title}`}
              data-cursor-label={tr("Lire", "تشغيل")}
              className={coverCls}
            >
              {cover}
            </button>
          ) : (
            <a
              href={pageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} : ${tr("voir sur Instagram", "شاهد على إنستغرام")}`}
              data-cursor-label="Instagram"
              className={coverCls}
            >
              {cover}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default SessionRecap;
