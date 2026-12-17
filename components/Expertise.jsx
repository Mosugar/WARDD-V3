"use client";
import { useEffect, useRef, useState } from "react";
import BlurText from "@/components/ui/BlurText";
import { useLang } from "@/lib/i18n";

/* ──────────────────────────────────────────────────────────────────────────
   SERVICES — edit freely.
   • video: YouTube demo id, opened in a new tab when the cell is clicked
   ────────────────────────────────────────────────────────────────────────── */
const SERVICES = [
  { title: "Recording", title_ar: "التسجيل", text: "Ta voix captée avec chaleur et précision.", text_ar: "صوتك مُسجَّل بدفء ودقة.", video: "fWlUmFIdGnA" },
  { title: "Mixage", title_ar: "المكساج", text: "Un son clair, puissant, prêt à sortir.", text_ar: "صوت واضح وقوي وجاهز للإصدار.", video: "3qLFE-tx5ec" },
  { title: "Beatmaking", title_ar: "صناعة الإيقاعات", text: "Des instrus originaux, exclusifs ou non.", text_ar: "إيقاعات أصلية، حصرية أو غير حصرية.", video: "S6HAWKi81bs" },
  { title: "Producing", title_ar: "الإنتاج", text: "De l'idée au morceau fini.", text_ar: "من الفكرة إلى الأغنية النهائية.", video: "iAKam37eHYM" },
  { title: "Ghost production", title_ar: "الإنتاج الخفي", text: "Une prod sur mesure, signée de ton nom.", text_ar: "إنتاج حسب الطلب يحمل اسمك.", video: "HYtqFjUIh8Q" },
  { title: "Composition", title_ar: "التأليف الموسيقي", text: "Mélodies, harmonies et topline avec toi.", text_ar: "ألحان وهارموني وتوب لاين معك.", video: "927oWsK59Zk" },
  { title: "Voice dubbing", title_ar: "الدبلجة الصوتية", text: "Doublage et voix off, calés sur l'image.", text_ar: "دبلجة وتعليق صوتي متزامن مع الصورة.", video: "8uT34tiBPR4" },
  { title: "Movie soundtracks", title_ar: "موسيقى الأفلام", text: "Des musiques originales pour l'image.", text_ar: "موسيقى أصلية للسينما والفيديو.", video: "E_59pKMr5Cs" },
];

const pad = (n) => String(n).padStart(2, "0");

const Expertise = () => {
  const { tr, isAr } = useLang();
  // "idle" = visible (no JS, reduced motion); "hidden" -> "shown" fades the grid up once
  const [reveal, setReveal] = useState("idle");
  const gridRef = useRef(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    setReveal("hidden");
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setReveal("shown"), io.disconnect()), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="services" className="container-x section-y pt-0">
      {/* No top padding: About's bottom padding already separates the two sections */}
      {/* Heading */}
      <div className="mb-8 lg:mb-12">
        <span className="label">{tr("Notre expertise", "خبرتنا")}</span>
        <h2 className="mt-5 text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] tracking-display">
          <BlurText
            key={isAr ? "ar" : "fr"}
            text={tr("Tout pour ton son", "كل ما يحتاجه صوتك")}
            delay={90}
            stepDuration={0.35}
            direction="bottom"
            blur={10}
            distance={28}
            color="#0a0a0a"
          />
        </h2>
      </div>

      {/* Services: all 8 at once, each cell opens its demo */}
      <ul
        ref={gridRef}
        className={`services-grid grid grid-cols-2 gap-px overflow-hidden rounded-media border border-line bg-line lg:grid-cols-4 ${
          reveal === "hidden" ? "is-hidden" : ""
        }`}
      >
        {SERVICES.map((s, i) => {
          const name = isAr ? s.title_ar : s.title;
          return (
            <li key={s.video} className="flex">
              <a
                href={`https://www.youtube.com/watch?v=${s.video}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tr(`${name} : voir la démo`, `${name}: شاهد العرض`)}
                data-cursor-label={tr("Démo", "العرض")}
                className="cursor-target group flex w-full flex-col gap-6 bg-paper p-4 outline-none transition-colors duration-300 ease-out hover:bg-ink focus-visible:bg-ink sm:p-6 lg:gap-10 lg:p-7"
              >
                <span className="flex items-center justify-between text-subtle transition-colors duration-300 group-hover:text-[#0dff88] group-focus-visible:text-[#0dff88]">
                  <span className="font-mono text-[11px] tracking-[0.06em]">{pad(i + 1)}</span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="rtl-flip">
                    <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="mt-auto">
                  <span className="block break-words text-[clamp(1.15rem,2vw,1.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
                    {name}
                  </span>
                  <span className="mt-2 block text-[13px] leading-snug text-muted transition-colors duration-300 group-hover:text-white/75 group-focus-visible:text-white/75 sm:text-[14px]">
                    {isAr ? s.text_ar : s.text}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <style jsx>{`
        .services-grid {
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .services-grid.is-hidden {
          opacity: 0;
          transform: translateY(24px);
        }
        @media (prefers-reduced-motion: reduce) {
          .services-grid {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Expertise;
