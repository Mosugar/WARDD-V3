"use client";
import { useEffect } from "react";
import { useRouter } from "next/router";
import BlurText from "@/components/ui/BlurText";
import TearTicket from "@/components/ui/TearTicket";
import { useLang } from "@/lib/i18n";
import SessionRecap, { reelEmbedUrl } from "@/components/SessionRecap";
import { SESSION_RECAP } from "@/data/sessionRecap";

/* Arabic texts for the tickets (French stays in PACKS below) */
const AR = {
  "Étudiant": "طالب",
  "Semi-Pro": "سيمي برو",
  "Pro": "برو",
  "Premium": "بريميوم",
  "900 DH": "900 درهم",
  "1500 DH": "1500 درهم",
  "2000 DH": "2000 درهم",
  "3500 DH": "3500 درهم",
  "800 DH avec carte étudiant": "800 درهم ببطاقة الطالب",
  "/ projet": "/ للمشروع",
  "Une formule essentielle pour enregistrer et finaliser un morceau en studio.":
    "صيغة أساسية لتسجيل أغنيتك وإنهائها في الاستوديو.",
  "Une formule pensée pour les artistes qui souhaitent bénéficier d'un accompagnement studio plus complet et de contenu pour leurs réseaux sociaux.":
    "صيغة مصممة للفنانين الذين يريدون مرافقة أكمل في الاستوديو ومحتوى لشبكاتهم الاجتماعية.",
  "Une formule de production plus complète, qui associe travail en studio, création instrumentale et contenu vidéo.":
    "صيغة إنتاج أكمل تجمع بين العمل في الاستوديو وصناعة الإيقاع ومحتوى الفيديو.",
  "L'expérience studio la plus complète, avec une production musicale personnalisée et une formule Full Session.":
    "تجربة الاستوديو الأكمل، مع إنتاج موسيقي مخصص وصيغة الجلسة الكاملة.",
  "Enregistrement": "التسجيل",
  "3 h incluses": "3 ساعات مشمولة",
  "5 h incluses": "5 ساعات مشمولة",
  "Mixage": "المكساج",
  "Mastering": "الماسترينغ",
  "Shooting photo offert": "جلسة تصوير مجانية",
  "Composition / beatmaking": "التأليف / صناعة الإيقاع",
  "3 h de création au studio": "3 ساعات من الإبداع في الاستوديو",
  "Beat exclusif avec droits d'exploitation exclusifs": "إيقاع حصري مع حقوق استغلال حصرية",
  "Composition musicale incluse": "تأليف موسيقي مشمول",
  "Tuning vocal avancé +": "ضبط صوتي متقدم +",
  "Vidéo des coulisses de la session, pour les réseaux sociaux": "فيديو من كواليس الجلسة لشبكاتك الاجتماعية",
  "Vidéo « Sess rec. »": "فيديو «\u2066Sess rec.\u2069»",
  "BTS premium de la session": "كواليس الجلسة بجودة بريميوم",
  "Session limitée à 5 heures": "الجلسة محددة في 5 ساعات",
  "Heures supplémentaires : +100 DH par tranche de 2 heures": "الساعات الإضافية: 100+ درهم لكل ساعتين",
  "* Heures supplémentaires : +100 DH par tranche de 2 heures": "* الساعات الإضافية: 100+ درهم لكل ساعتين",
  "Full Session": "جلسة كاملة",
  "Sans limite d'heures. Prends tout ton temps.": "بدون حدّ للساعات. خذ كل وقتك.",
};

const EXTRA_HOURS = "Heures supplémentaires : +100 DH par tranche de 2 heures";

/* ──────────────────────────────────────────────────────────────────────────
   PACKS — edit content here.
   Each pack is a ticket. Tearing the stub off = "Réserver".
   • image:  banner photo (in /public/images/packs)
   • rotate: resting tilt in degrees (the ticket also tilts toward the cursor)
   • recap:  feature that links to the Session Recap example (when one is set)
   ────────────────────────────────────────────────────────────────────────── */
const PACKS = [
  {
    id: "etudiant",
    name: "Étudiant",
    price: "900 DH",
    priceNote: "800 DH avec carte étudiant",
    description: "Une formule essentielle pour enregistrer et finaliser un morceau en studio.",
    featured: false,
    image: "/images/packs/etudiant.jpg",
    imageAlt: "Artiste au micro dans la cabine d'enregistrement",
    rotate: 0,
    features: [
      { text: "Enregistrement", detail: "3 h incluses" },
      "Mixage",
      "Mastering",
      "Shooting photo offert",
    ],
    note: `* ${EXTRA_HOURS}`,
    theme: {
      background: "#e9edf2",
      stubBackground: "#f6f8fa",
      color: "#0a0a0a",
      borderColor: "#d3d9e0",
    },
  },
  {
    id: "semi-pro",
    name: "Semi-Pro",
    price: "1500 DH",
    description:
      "Une formule pensée pour les artistes qui souhaitent bénéficier d'un accompagnement studio plus complet et de contenu pour leurs réseaux sociaux.",
    featured: false,
    rotate: 0,
    features: [
      { text: "Enregistrement", detail: "5 h incluses" },
      "Mixage",
      "Mastering",
      "Shooting photo offert",
      "Vidéo des coulisses de la session, pour les réseaux sociaux",
      { text: "Session limitée à 5 heures", detail: EXTRA_HOURS },
    ],
    theme: {
      background: "#e3e9e8",
      stubBackground: "#f1f5f4",
      color: "#0a0a0a",
      borderColor: "#c9d3d1",
    },
  },
  {
    id: "pro",
    name: "Pro",
    price: "2000 DH",
    priceNote: "/ projet",
    description:
      "Une formule de production plus complète, qui associe travail en studio, création instrumentale et contenu vidéo.",
    featured: true,
    image: "/images/packs/pro.jpg",
    imageAlt: "Artiste avec casque en session d'enregistrement",
    rotate: 0,
    features: [
      { text: "Enregistrement", detail: "5 h incluses" },
      "Mixage",
      "Mastering",
      { text: "Composition / beatmaking", detail: "3 h de création au studio" },
      "Shooting photo offert",
      { text: "Vidéo « Sess rec. »", detail: "BTS premium de la session", recap: true },
      { text: "Session limitée à 5 heures", detail: EXTRA_HOURS },
    ],
    theme: {
      background: "#0a0a0a",
      stubBackground: "#171717",
      color: "#ffffff",
      borderColor: "rgba(255,255,255,0.16)",
    },
  },
  {
    id: "premium",
    name: "Premium",
    price: "3500 DH",
    priceNote: "/ projet",
    description:
      "L'expérience studio la plus complète, avec une production musicale personnalisée et une formule Full Session.",
    featured: false,
    image: "/images/packs/premium.jpg",
    imageAlt: "Producteur aux claviers dans le studio",
    rotate: 0,
    features: [
      "Enregistrement",
      "Mixage",
      "Mastering",
      "Beat exclusif avec droits d'exploitation exclusifs",
      "Composition musicale incluse",
      "Tuning vocal avancé +",
      "Shooting photo offert",
      { text: "Vidéo « Sess rec. »", recap: true },
    ],
    highlight: { title: "Full Session", detail: "Sans limite d'heures. Prends tout ton temps." },
    theme: {
      background: "#dde5ee",
      stubBackground: "#eef2f7",
      color: "#0a0a0a",
      borderColor: "#c6d1dd",
    },
  },
];

// Ticket design size (scales down automatically on small screens)
const TICKET = { width: 320, height: 780, stub: 120 };

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
    <circle cx="12" cy="12" r="10" fill="currentColor" />
    <path
      d="M8.5 12.2l2.3 2.3 4.7-4.9"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ stroke: "var(--tt-bg)" }}
    />
  </svg>
);

const Package = () => {
  const { tr, isAr } = useLang();
  const a = (fr) => (isAr && AR[fr] ? AR[fr] : fr);
  const router = useRouter();
  const hasRecap = !!reelEmbedUrl(SESSION_RECAP.reelUrl);

  useEffect(() => {
    router.prefetch("/booking");
  }, [router]);

  const book = (pack) => {
    // Let the torn ticket settle for a beat, then go to booking
    setTimeout(() => router.push(`/booking?pack=${pack.id}`), 450);
  };

  return (
    <section id="package" className="container-x section-y">
      {/* Heading */}
      <div className="mb-14 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="label">{tr("Nos packs", "باقاتنا")}</span>
          <h2 className="mt-5 text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] tracking-display">
            <BlurText
              key={isAr ? "ar" : "fr"}
              text={tr("Choisis ton pack", "اختر باقتك")}
              delay={90}
              stepDuration={0.35}
              direction="bottom"
              blur={10}
              distance={28}
              color="#0a0a0a"
            />
          </h2>
        </div>
        <p className="max-w-[36ch] text-[15px] leading-relaxed sm:text-base">
          {tr(
            "Trouve la formule qui te correspond, puis déchire le coupon pour lancer ta réservation.",
            "اختر الصيغة التي تناسبك، ثم اسحب القسيمة لبدء حجزك."
          )}
        </p>
      </div>

      {/* Tickets */}
      {/* 1 column on phones, 2 on tablets / laptops, 4 only where each ticket keeps a readable size */}
      <div className="grid grid-cols-1 justify-items-center gap-14 md:grid-cols-2 md:items-start md:gap-x-8 md:gap-y-16 min-[1440px]:grid-cols-4 min-[1440px]:gap-x-6">
        {PACKS.map((pack, i) => (
          <div
            key={pack.id}
            className={`relative w-full max-w-[320px] ${
              pack.featured ? "min-[1440px]:-translate-y-6" : ""
            }`}
          >
            {/* Soft contact shadow so the ticket feels like it floats */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 -bottom-4 h-12 rounded-full bg-ink/30 blur-2xl"
            />

            <TearTicket
              orientation="vertical"
              width={TICKET.width}
              height={TICKET.height}
              stubSize={TICKET.stub}
              radius={22}
              holes={13}
              holeSize={6}
              notch={12}
              roughness={0.6}
              tearAngle={30}
              stretch={30}
              resistance={0.45}
              rotate={pack.rotate}
              tilt
              tiltMax={10}
              tiltReach={340}
              perspective={900}
              parallax={10}
              recenter={false}
              border
              borderWidth={1}
              background={pack.theme.background}
              stubBackground={pack.theme.stubBackground}
              color={pack.theme.color}
              borderColor={pack.theme.borderColor}
              ariaLabel={tr(`Déchirer pour réserver le pack ${pack.name}`, `اسحب لحجز باقة ${a(pack.name)}`)}
              onTear={() => book(pack)}
              stub={
                <div className="flex h-full items-center justify-between px-7">
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] opacity-60">
                      {tr("Déchire pour réserver", "اسحب القسيمة للحجز")}
                    </span>
                    <span className="text-[1.7rem] font-bold leading-none tracking-heading">
                      {tr("Réserver", "احجز")}
                    </span>
                  </div>
                  <span
                    className="grid h-12 w-12 place-items-center rounded-full"
                    style={{
                      border:
                        "1px solid color-mix(in srgb, currentColor 28%, transparent)",
                    }}
                  >
                    <svg
                      className="anim-nudge"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 4v15m0 0l-6-6m6 6l6-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              }
            >
              {/* Ticket body — top-to-bottom flow, so nothing can run under the stub */}
              <div className="flex h-full flex-col px-7 pb-6 pt-7" data-ticket-body>
                {/* Top pills */}
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.06em]"
                    style={{ border: "1px solid color-mix(in srgb, currentColor 25%, transparent)" }}
                  >
                    N° 0{i + 1}
                  </span>
                  {pack.featured && (
                    <span className="rounded-full bg-[#0dff88] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink">
                      {tr("Populaire", "الأكثر طلباً")}
                    </span>
                  )}
                </div>

                {/* Name + price */}
                <h3 className="mt-7 whitespace-nowrap text-[2.4rem] font-extrabold uppercase leading-none tracking-[-0.04em] text-inherit">
                  {a(pack.name)}
                </h3>
                <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-[1.5rem] font-bold tracking-heading">{a(pack.price)}</span>
                  {pack.priceNote && (
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] opacity-60">{a(pack.priceNote)}</span>
                  )}
                </div>
                <p className="mt-3 text-[13px] leading-snug !text-current opacity-70">{a(pack.description)}</p>

                {/* Divider */}
                <div
                  className="mb-4 mt-5 h-px shrink-0"
                  style={{ background: "color-mix(in srgb, currentColor 15%, transparent)" }}
                />

                {/* Features (+ optional note / highlight) */}
                <ul className="flex flex-col gap-[9px] text-[14.5px] leading-tight">
                  {pack.features.map((feature) => {
                    const f = typeof feature === "string" ? { text: feature } : feature;
                    return (
                      <li key={f.text} className="flex items-start gap-3">
                        <Check />
                        <span>
                          {a(f.text)}
                          {f.detail && <span className="mt-0.5 block text-[12px] opacity-60">{a(f.detail)}</span>}
                          {f.recap && hasRecap && (
                            <a
                              href="#session-recap"
                              onPointerDown={(e) => e.stopPropagation()}
                              data-cursor-label={tr("Voir", "شاهد")}
                              className="cursor-target mt-1 flex w-fit items-center gap-1 text-[12px] font-medium underline underline-offset-[3px]"
                            >
                              {tr("Voir un exemple", "شاهد مثالاً")}
                              <span aria-hidden="true">↓</span>
                            </a>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                {pack.note && <p className="mt-auto pt-4 text-[12px] leading-snug !text-current opacity-60">{a(pack.note)}</p>}
                {pack.highlight && (
                  <div className="relative mt-auto overflow-hidden rounded-2xl bg-ink px-4 py-3 text-white">
                    <div
                      className="pointer-events-none absolute -right-6 -top-10 h-24 w-24 rounded-full opacity-70 blur-xl"
                      style={{ background: "radial-gradient(circle, #0dff88 0%, rgba(13,255,136,0) 70%)" }}
                    />
                    <div className="relative flex items-center gap-2 text-[15px] font-extrabold uppercase tracking-[-0.01em]">
                      <span className="text-[#0dff88]">∞</span> {a(pack.highlight.title)}
                    </div>
                    <div className="relative mt-0.5 text-[12px] text-white/70">{a(pack.highlight.detail)}</div>
                  </div>
                )}
              </div>
            </TearTicket>
          </div>
        ))}
      </div>

      <SessionRecap />
    </section>
  );
};

export default Package;
