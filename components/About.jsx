"use client";
import { useEffect, useRef, useState } from "react";
import BlurText from "@/components/ui/BlurText";
import { useLang } from "@/lib/i18n";

/* ── Edit the text here: words between ** are highlighted in ink ─────────── */
const INTRO = {
  fr: "Né en 2016 de l’envie de quelques passionnés d’enregistrer leur propre musique, **Wardd Studio est devenu un hub créatif** qui réunit le son, la photo et la vidéo. **Plus de 350 artistes** y sont passés, des premières prises aux projets confirmés. Notre rôle : comprendre ton univers et te donner les moyens de créer. **Tes masters restent à toi.**",
  ar: "وُلد سنة 2016 من رغبة مجموعة من الشغوفين في تسجيل موسيقاهم الخاصة، **وأصبح Wardd Studio مركزاً إبداعياً** يجمع الصوت والصورة والفيديو. مرّ به **أكثر من 350 فناناً**، من التسجيلات الأولى إلى مشاريع المحترفين. دورنا أن نفهم عالمك ونمنحك وسائل الإبداع. **حقوق الماستر تبقى لك.**",
};

// "a **b** c" -> a <span class="text-ink">b</span> c
const highlight = (text) =>
  text.split("**").map((part, i) => (i % 2 ? <span key={i} className="text-ink">{part}</span> : part));

/* ── Key numbers (value is animated from 0 when it appears) ─────────────── */
const STATS = [
  { value: 2016, label: { fr: "Année de création", ar: "سنة التأسيس" }, plain: true },
  { value: 500, suffix: "+", label: { fr: "Titres produits", ar: "عمل موسيقي منتَج" } },
  { value: 350, suffix: "+", label: { fr: "Artistes accompagnés", ar: "فنان رافقناه" } },
  { text: { fr: "3 en 1", ar: "3 في 1" }, label: { fr: "Son · Photo · Vidéo", ar: "صوت · صورة · فيديو" } },
];

// Shows the final number by default (no JS, slow phones, translated pages),
// and only counts up from 0 once the numbers scroll into view.
const CountUp = ({ value, suffix = "", plain = false, start }) => {
  const [n, setN] = useState(value);
  useEffect(() => {
    if (!start || plain) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value, plain]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
};

const About = () => {
  const { tr, pick, isAr } = useLang();
  const [statsOn, setStatsOn] = useState(false);
  // "idle" = visible (no JS, reduced motion); "hidden" -> "shown" fades the text up once
  const [reveal, setReveal] = useState("idle");
  const statsRef = useRef(null);
  const textRef = useRef(null);

  // Start the counters when the numbers come into view
  useEffect(() => {
    const el = statsRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return setStatsOn(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setStatsOn(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Fade the text up the first time it enters the screen
  useEffect(() => {
    const el = textRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    setReveal("hidden");
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setReveal("shown"), io.disconnect()), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="about" className="container-x section-y">
      {/* Intro */}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <span className="label">{tr("Notre histoire", "قصتنا")}</span>
          <h2 className="mt-5 whitespace-nowrap text-[clamp(2.2rem,4vw,4rem)] font-bold leading-[0.98] tracking-[-0.04em]">
            <BlurText
              key={isAr ? "ar" : "fr"}
              text={tr("Qui sommes-nous ?", "من نحن؟")}
              delay={90}
              stepDuration={0.35}
              direction="bottom"
              blur={10}
              distance={28}
              color="#0a0a0a"
            />
          </h2>
        </div>
        <div ref={textRef} className={`about-text relative ps-6 sm:ps-8 ${reveal === "hidden" ? "is-hidden" : ""}`}>
          {/* Thin green line, on the reading side (left in French, right in Arabic) */}
          <span className="about-line absolute bottom-1 start-0 top-1 w-[2px] rounded-full" aria-hidden="true" />
          <p className="text-[clamp(1.3rem,2.2vw,2rem)] font-medium leading-[1.3] tracking-[-0.02em] !text-subtle">
            {highlight(isAr ? INTRO.ar : INTRO.fr)}
          </p>
        </div>
      </div>

      {/* Numbers */}
      <div ref={statsRef} className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-media border border-line bg-line lg:mt-16 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label.fr} className="flex flex-col justify-between gap-10 bg-paper p-6 sm:p-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-subtle">{pick(s.label)}</span>
            <span translate="no" className="notranslate whitespace-nowrap text-[clamp(2.4rem,4.6vw,4.6rem)] font-bold leading-none tracking-[-0.05em] text-ink">
              {s.text ? pick(s.text) : <CountUp value={s.value} suffix={s.suffix} plain={s.plain} start={statsOn} />}
            </span>
          </div>
        ))}
      </div>
      <style jsx>{`
        /* Same green gradient as the hero waves */
        .about-line {
          background: linear-gradient(180deg, #0dff88 0%, #0a7a45 35%, #0dff88 65%, #063d24 100%);
        }
        .about-text {
          transition: opacity 0.9s ease-out, transform 0.9s ease-out;
        }
        .about-text.is-hidden {
          opacity: 0;
          transform: translateY(24px);
        }
        @media (prefers-reduced-motion: reduce) {
          .about-text {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
