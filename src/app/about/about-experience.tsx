"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import { courses, subjects } from "@/lib/catalog";

import { faqs, features, howItWorks, reviews, values } from "./about-content";
import styles from "./about.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, y = 32, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/* ───────────────────────────── Hero ───────────────────────────── */

function Hero() {

  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 pt-8 sm:px-6 lg:pt-14" aria-labelledby="about-title">
      <div className="grid items-end gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <h1 id="about-title" className="text-[clamp(40px,6.4vw,88px)] font-semibold uppercase leading-[0.95] tracking-[-0.045em] text-ink">
          {["A better way", "to keep learning."].map((line, index) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${index === 1 ? "text-brand" : ""}`}
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease, delay: 0.1 + index * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="max-w-md pb-2 lg:justify-self-end"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.35 }}
        >
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            Curiosity does not follow a timetable. SI Tutor brings clear lessons, useful study files and your progress together in one place.
          </p>
          <Link href="/subjects" className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="border-b border-ink/30 pb-0.5 transition-colors group-hover:border-brand group-hover:text-brand">Explore courses</span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-white transition-colors group-hover:bg-brand">
              <ArrowIcon className="h-3.5 w-3.5" />
            </span>
          </Link>
        </motion.div>
      </div>


    </section>
  );
}

/* ─────────────────────── Mission & values bento ─────────────────────── */

function ValueIcon({ name }: { name: (typeof values)[number]["icon"] }) {
  const common = { fill: "none", stroke: "#E2E8F0", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
      {name === "spark" && (
        <>
          <path {...common} d="M16 4v6M16 22v6M4 16h6M22 16h6" />
          <circle cx="16" cy="16" r="3.2" fill="#2DD4BF" />
          <path {...common} d="m8 8 3 3M21 21l3 3M24 8l-3 3M11 21l-3 3" opacity=".45" />
        </>
      )}
      {name === "stack" && (
        <>
          <path {...common} d="M16 5 4 11l12 6 12-6z" />
          <path {...common} d="m4 16 12 6 12-6" />
          <path {...common} d="m4 21 12 6 12-6" opacity=".45" />
          <circle cx="16" cy="11" r="2" fill="#2DD4BF" />
        </>
      )}
      {name === "prism" && (
        <>
          <path {...common} d="M16 4 5 26h22z" />
          <path {...common} d="M16 4v22" opacity=".45" />
          <circle cx="16" cy="19" r="2.4" fill="#2DD4BF" />
        </>
      )}
    </svg>
  );
}

function ValueCard({ value, delay }: { value: (typeof values)[number]; delay: number }) {
  return (
    <motion.article
      className="flex min-h-[220px] flex-col justify-between rounded-3xl border p-6 transition-shadow hover:shadow-[0_24px_44px_-26px_rgba(45,212,191,0.45)] sm:aspect-square sm:min-h-0"
      style={{ background: `linear-gradient(160deg, color-mix(in srgb, ${value.tone} 14%, #0f1d36), #0b1225 70%)`, borderColor: `color-mix(in srgb, ${value.tone} 26%, transparent)` }}
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease, delay }}
      whileHover={{ y: -6 }}
    >
      <ValueIcon name={value.icon} />
      <div>
        <h3 className="text-xl font-semibold tracking-[-0.03em] !text-[#2dd4bf] sm:text-2xl">
          {value.title}
        </h3>
        <p className="mt-2 text-sm leading-snug !text-[#c3d3ea]">
          {value.text}
        </p>
      </div>
    </motion.article>
  );
}

function Shape({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <motion.div
      className="hidden aspect-square lg:block"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function Mission() {
  const [sky, lavender, mint] = values;
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-24 sm:px-6 lg:py-32" aria-labelledby="mission-title">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal className="sm:col-span-2 lg:pr-10 lg:pt-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand">OUR MISSION</p>
          <h2 id="mission-title" className="mt-4 text-[clamp(34px,4.4vw,58px)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink">
            Reimagining personalized learning with purpose
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600">
            SI Tutor combines adaptive AI, carefully structured courses and clear progress tracking so every learner can understand deeply, practise with confidence and keep moving forward.
          </p>
        </Reveal>

        <ValueCard value={sky} delay={0.05} />

        <Shape delay={0.15}>
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <defs>
              <linearGradient id="shape-tri" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#2563eb" />
                <stop offset="1" stopColor="#2dd4bf" />
              </linearGradient>
            </defs>
            <path d="M88 2c6 0 10 4 10 10v76c0 6-4 10-10 10H14C5 98 1 91 7 84L80 6c2-3 5-4 8-4z" fill="url(#shape-tri)" opacity=".85" />
          </svg>
        </Shape>

        <Shape delay={0.1}>
          <div className="grid h-full w-full grid-cols-2 gap-3">
            <span className="rounded-2xl !bg-[#2dd4bf]" />
            <span className="rounded-2xl rounded-tr-[100%] !bg-[linear-gradient(135deg,#8b5cf6,#6366f1)]" />
            <span className="rounded-2xl !bg-[#38bdf8]" />
            <span className="rounded-2xl !bg-[linear-gradient(135deg,#2563eb,#1e40af)]" />
          </div>
        </Shape>

        <ValueCard value={lavender} delay={0.15} />

        <Shape delay={0.2}>
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <defs>
              <linearGradient id="shape-wave" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#a78bfa" />
                <stop offset="1" stopColor="#2563eb" />
              </linearGradient>
            </defs>
            <path d="M0 24C0 6 22-2 34 16c10 15 14 34 24 34s14-26 26-34C94 8 100 16 100 26v62c0 6-4 10-10 10H10C4 98 0 94 0 88z" fill="url(#shape-wave)" opacity=".85" />
          </svg>
        </Shape>

        <ValueCard value={mint} delay={0.25} />
      </div>
    </section>
  );
}

/* ─────────────────────── Why choose SI Tutor ─────────────────────── */

const dotPatterns: Record<string, string[]> = {
  bars: [
    "......x",
    "......x",
    "....x.x",
    "....x.x",
    "..x.x.x",
    "..x.x.x",
    "x.x.x.x",
  ],
  file: [
    "xxxxx..",
    "x...xx.",
    "x.....x",
    "x.xxx.x",
    "x.....x",
    "x.xxx.x",
    "xxxxxxx",
  ],
};

function DotIcon({ name }: { name: (typeof features)[number]["icon"] }) {
  const dots: { x: number; y: number; r: number; accent?: boolean }[] = [];
  if (name === "bars" || name === "file") {
    dotPatterns[name].forEach((row, y) =>
      [...row].forEach((cell, x) => {
        if (cell === "x") dots.push({ x: 4 + x * 6.67, y: 4 + y * 6.67, r: 1.7, accent: name === "bars" && x === 6 && y < 2 });
      }),
    );
  } else if (name === "clock") {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      dots.push({ x: 24 + Math.cos(a) * 18, y: 24 + Math.sin(a) * 18, r: 1.7 });
    }
    [0, 1, 2].forEach((s) => dots.push({ x: 24, y: 24 - s * 4.5, r: 1.7, accent: true }));
    [1, 2].forEach((s) => dots.push({ x: 24 + s * 4.2, y: 24, r: 1.7 }));
  } else {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      [7, 13, 19].forEach((d) => dots.push({ x: 24 + Math.cos(a) * d, y: 24 + Math.sin(a) * d, r: d === 19 ? 1.4 : 1.7 }));
    }
    dots.push({ x: 24, y: 24, r: 2.6, accent: true });
  }
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
      {dots.map((dot, index) => (
        <circle key={index} cx={dot.x.toFixed(2)} cy={dot.y.toFixed(2)} r={dot.r} fill={dot.accent ? "#2DD4BF" : "#CBD5E1"} />
      ))}
    </svg>
  );
}

function WhyChoose() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-24 sm:px-6 lg:py-32" aria-labelledby="why-title">
      <Reveal>
        <h2 id="why-title" className="mx-auto max-w-xl text-center text-[clamp(34px,4.4vw,58px)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink">
          Where curiosity meets intelligence
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
        {features.map((feature, index) => (
          <motion.article
            key={feature.title}
            className={`flex min-h-[300px] flex-col justify-between rounded-3xl border p-6 lg:min-h-[360px] ${index % 2 ? "lg:mt-10" : ""}`}
            style={{ background: `linear-gradient(170deg, color-mix(in srgb, ${feature.tone} 14%, #0f1d36), #0b1225 75%)`, borderColor: `color-mix(in srgb, ${feature.tone} 24%, transparent)` }}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <DotIcon name={feature.icon} />
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.03em] !text-[#2dd4bf]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed !text-[#c3d3ea]">
                {feature.text}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}


/* ─────────────────────── How the AI tutor works ─────────────────────── */

function StepIcon({ name }: { name: (typeof howItWorks)[number]["icon"] }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      {name === "ask" && <path {...common} d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm5 4a2 2 0 1 1 2.5 1.94c-.3.08-.5.35-.5.66V12m0 2.2v.1" />}
      {name === "explain" && <path {...common} d="M4 18h4l2-5 3 7 2-4h5M6 6h12M6 10h7" />}
      {name === "practise" && <path {...common} d="M4 12a8 8 0 0 1 13.66-5.66M20 12a8 8 0 0 1-13.66 5.66M18 3v4h-4M6 21v-4h4m-1-5 2 2 4-4" />}
    </svg>
  );
}

function HowItWorks() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-24 sm:px-6 lg:py-28" aria-labelledby="how-title">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <Reveal className="relative mx-auto aspect-square w-full max-w-[460px]">
          <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.28),transparent_68%)]" aria-hidden="true" />
          <Image src="/home/hero-robot-popout.png" alt="The SI Tutor robot, your AI tutor, holding a tablet" fill sizes="(max-width: 1024px) 80vw, 460px" className="object-contain drop-shadow-[0_28px_40px_rgba(2,8,23,0.55)]" />
        </Reveal>
        <div>
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-brand">HOW THE AI TUTOR WORKS</p>
            <h2 id="how-title" className="mt-4 text-[clamp(32px,4vw,52px)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
              A tutor that explains every step
            </h2>
          </Reveal>
          <ol className="mt-10 grid gap-4">
            {howItWorks.map((step, index) => (
              <motion.li
                key={step.title}
                className="flex gap-5 rounded-3xl border border-[#2dd4bf26] bg-[#0f1d36cc] p-5 sm:p-6"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease, delay: index * 0.12 }}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#2dd4bf1f] text-[#2dd4bf]">
                  <StepIcon name={step.icon} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                    <span className="mr-2 text-[#2dd4bf]">Step {index + 1}</span>{step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── What you get (real catalogue facts) ─────────────────────── */

function Facts() {
  const lowestPrice = Math.min(...courses.map((course) => course.price));
  const facts = [
    { value: `${courses.length}`, label: "courses to choose from" },
    { value: `${subjects.length}`, label: "subject areas, from HSC to Australian Citizenship" },
    { value: `$${lowestPrice} AUD`, label: "starting price for a single course" },
    { value: "3 months", label: "of access to every lesson and study file" },
  ];
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 sm:px-6" aria-label="SI Tutor at a glance">
      <Reveal>
        <dl className="grid overflow-hidden rounded-[32px] border border-[#2dd4bf2e] bg-[linear-gradient(120deg,#0b1225,#142746_60%,#173a5a)] sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <div key={fact.label} className={`p-7 sm:p-8 ${index ? "border-t border-[#ffffff14] sm:border-t-0 sm:border-l" : ""} ${index === 2 ? "sm:border-l-0 lg:border-l" : ""} ${index > 1 ? "sm:border-t lg:border-t-0" : ""}`}>
              <dt className="sr-only">{fact.label}</dt>
              <dd className="text-[clamp(30px,3.2vw,44px)] font-semibold leading-none tracking-[-0.04em] text-[#2dd4bf] [font-variant-numeric:tabular-nums]">{fact.value}</dd>
              <dd className="mt-3 max-w-[22ch] text-sm leading-snug text-slate-600">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <Reveal delay={0.1} className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600">
        <span>Bundles such as the IELTS Complete Package save more.</span>
        <Link href="/pricing" className="font-semibold text-[#2dd4bf] underline decoration-[#2dd4bf66] underline-offset-4 hover:decoration-[#2dd4bf]">See pricing and plans</Link>
      </Reveal>
    </section>
  );
}

/* ─────────────────────────── FAQ ─────────────────────────── */

function Faq() {
  return (
    <section className="mx-auto w-full max-w-[900px] px-4 py-24 sm:px-6 lg:py-28" aria-labelledby="faq-title">
      <Reveal>
        <h2 id="faq-title" className="text-center text-[clamp(32px,4vw,52px)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
          Questions learners ask
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-3">
        {faqs.map((faq) => (
          <details key={faq.question} className={`${styles.faqItem} group rounded-3xl border border-[#ffffff1a] bg-[#0f1d36cc] px-6 py-5 open:border-[#2dd4bf4d]`}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold text-ink">
              {faq.question}
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#2dd4bf1f] text-[#2dd4bf] transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
              </span>
            </summary>
            <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-slate-600">
              {faq.answer}
              {faq.link && <> <Link href={faq.link.href} className="font-semibold text-[#2dd4bf] underline underline-offset-4">{faq.link.label}</Link></>}
            </p>
          </details>
        ))}
      </div>
      <Reveal delay={0.1} className="mt-10 flex flex-col items-center gap-3 text-center text-sm text-slate-600">
        <p>Still have a question? We are based in Sydney and happy to help.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="mailto:info@situtor.com.au" className="rounded-full border border-[#2dd4bf66] px-5 py-2.5 font-semibold text-[#2dd4bf] transition hover:bg-[#2dd4bf1a]">info@situtor.com.au</a>
          <a href="tel:+61433798689" className="rounded-full border border-[#ffffff33] px-5 py-2.5 font-semibold text-ink transition hover:bg-[#ffffff12]">0433 798 689</a>
        </div>
      </Reveal>
    </section>
  );
}

/* ─────────────────────── Parallax banner ─────────────────────── */

function PotentialBanner() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const textY = useTransform(scrollYProgress, [0.2, 0.8], [60, -60]);

  return (
    <section ref={section} className="relative isolate h-[clamp(540px,88vh,820px)] overflow-hidden [mask-image:linear-gradient(180deg,transparent_0%,#000_22%,#000_78%,transparent_100%)]" aria-labelledby="potential-title">
      <motion.div className="absolute inset-[-14%_0] -z-10" style={{ y: imageY }}>
        <Image
          src="/catalog/hsc-classroom-background.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,23,42,0.7),rgba(15,38,78,0.78)_55%,rgba(15,23,42,0.84))]" />


      <motion.div style={{ y: textY }} className="mx-auto flex h-full max-w-[1100px] flex-col items-center justify-center px-6 text-center">
        <h2 id="potential-title" className="text-[clamp(40px,7.4vw,108px)] font-semibold uppercase leading-[0.92] tracking-[-0.045em] text-white">
          Unlock your full
          <br />
          learning potential
        </h2>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/signup" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-blue-50">
            Try Free Demo
          </Link>
          <Link href="/subjects" className="rounded-full border border-white/60 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20">
            Explore Courses
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

/* ─────────────────────── Testimonials marquee ─────────────────────── */

function ReviewRow({ reverse = false }: { reverse?: boolean }) {
  const list = reverse ? [...reviews].reverse() : [...reviews];
  return (
    <div className={styles.marquee}>
      <div className={`${styles.marqueeTrack} ${reverse ? styles.marqueeReverse : ""}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1 || undefined}>
            {list.map((review) => (
              <article key={review.name} className="flex w-[300px] shrink-0 flex-col justify-between rounded-3xl bg-mist p-6 sm:w-[340px]">
                <div>
                  <p className="text-base tracking-[0.12em] text-brand" aria-label="5 out of 5 stars">★★★★★</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">“{review.quote}”</p>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <Image src={`/account-avatars/${review.avatar}.png`} alt="" width={40} height={40} className="h-10 w-10 rounded-xl object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-ink">{review.name}</p>
                    <p className="text-xs text-slate-500">{review.track}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Testimonials() {
  return (
    <section className="py-24 lg:py-28" aria-labelledby="reviews-title">
      <Reveal className="px-4">
        <h2 id="reviews-title" className="mx-auto max-w-2xl text-center text-[clamp(34px,4.4vw,58px)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink">
          Trusted by students and lifelong learners
        </h2>
        <p className="mt-4 text-center text-xs text-slate-400">Sample reviews for design preview. Real learner reviews will appear here after launch.</p>
      </Reveal>
      <div className="mt-12 grid gap-4">
        <ReviewRow />
        <ReviewRow reverse />
      </div>
    </section>
  );
}

/* ─────────────────────────── Page ─────────────────────────── */

export function AboutExperience() {
  return (
    <MotionConfig reducedMotion="user">
      <main
        id="main-content"
        tabIndex={-1}
        className={`${styles.aboutPage} overflow-x-clip`}
      >
          <Hero />
          <Mission />
          <HowItWorks />
          <Facts />
          <WhyChoose />
          <Testimonials />
          <Faq />
          <PotentialBanner />
      </main>
    </MotionConfig>
  );
}
