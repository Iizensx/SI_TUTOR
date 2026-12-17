"use client";

import Image from "next/image";
import Link from "next/link";
import { BookOpen, BrainCircuit, ChartNoAxesColumnIncreasing, Clock } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { MotionConfig, motion, useScroll, useTransform } from "framer-motion";


import { features } from "./about-content";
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

const band = "relative isolate overflow-hidden";
const inner = "mx-auto w-full max-w-[1180px] px-5 sm:px-8";
const accent = "text-[#45e5f5]";

function CtaButton({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <Link href="/subjects" className={`inline-flex items-center rounded-full bg-[#45e5f5] px-6 py-3 text-[15px] font-bold text-[#06202e] shadow-[0_6px_24px_-6px_#45e5f5aa] transition hover:bg-[#7aeffa] ${className}`}>
      {children}
    </Link>
  );
}

function Hero() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const robotY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  return (
    <section ref={section} className={band} aria-labelledby="about-title">
      <div className="mx-auto grid w-full max-w-[1760px] items-center gap-6 px-[5vw] py-8 md:min-h-[clamp(420px,62vh,560px)] md:grid-cols-2 md:py-8">
        <motion.div className="md:justify-self-center md:pl-[4vw]" style={{ y: textY }}><motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
          <h1 id="about-title" className="text-[clamp(44px,6.2vw,84px)] min-[1280px]:text-[clamp(44px,4.5vw,84px)] font-bold leading-[1.02] tracking-[-0.05em] !text-white">
            <span className="whitespace-nowrap">AI-Powered</span> <span className={`block ${accent}`}>Education</span>
          </h1>
          <p className="mt-5 max-w-xl text-[clamp(15px,1.3vw,18px)] leading-relaxed !text-[#c3d3ea]">
            Personalised learning, intelligent tutoring and practical skills for your future.
          </p>
          <CtaButton className="mt-6">Explore Courses</CtaButton>
        </motion.div></motion.div>
        <motion.div className="relative mx-auto aspect-[7/6] w-full max-w-[500px] md:ml-auto" style={{ y: robotY }}><motion.div className="absolute inset-0" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1, y: [0, -14, 0] }} transition={{ opacity: { duration: 0.9, ease, delay: 0.1 }, scale: { duration: 0.9, ease, delay: 0.1 }, y: { duration: 6, ease: "easeInOut", repeat: Infinity, delay: 1 } }}>
          <Image src="/about/robot-hero.png" alt="The SI Tutor robot giving a thumbs up" fill priority sizes="(max-width: 768px) 90vw, 640px" className="object-contain drop-shadow-[0_24px_40px_rgba(2,8,23,0.5)]" />
        </motion.div></motion.div>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section className={`${band}`} aria-labelledby="mission-title">
      <div className="grid md:grid-cols-2">
        <motion.div className="relative min-h-[260px] md:min-h-[380px]" initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, ease }}>
          <Image src="/about/student-learning.webp" alt="A student smiling while studying on a laptop" fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover object-[35%_30%] [mask-image:linear-gradient(90deg,#000_45%,transparent_98%),linear-gradient(180deg,transparent,#000_18%,#000_82%,transparent)] [mask-composite:intersect] [-webkit-mask-composite:source-in]" />
          </motion.div>
        <Reveal className="flex flex-col justify-center px-6 py-8 sm:px-12">
          <h2 id="mission-title" className="text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.1] tracking-[-0.02em] !text-white">
            Our <span className={accent}>Mission</span>
          </h2>
          <p className="mt-3 max-w-lg text-[clamp(15px,1.3vw,18px)] leading-relaxed !text-[#c3d3ea]">
            Making quality education accessible through intelligent technology and structured learning.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const tutorSteps = [
  { label: "Ask a question", path: "M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm5 4a2 2 0 1 1 2.5 1.94c-.3.08-.5.35-.5.66V12m0 2.2v.1" },
  { label: "Learn step by step", path: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" },
  { label: "Practise and improve", path: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-4 9 3 3 5-6" },
];

function LineIcon({ path, size = 28 }: { path: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const strip = [
  { label: "Flexible Learning", path: "M4 6h16v14H4zM4 10h16M8 3v4m8-4v4" },
  { label: "Progress Tracking", path: "M5 20v-6m5 6V8m5 12V4m5 16v-9" },
  { label: "Interactive Practice", path: "M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 11a1 1 0 1 0 1 1m0-1 7-8m0 0v4m0-4h-4" },
  { label: "24/7 AI Tutor", path: "M12 3a9 9 0 1 0 9 9M12 7v5l3 2m6-11v5h-5" },
];

function FeatureStrip() {
  return (
    <section className="border-y border-[#45e5f526] bg-[#0b1d3acc]" aria-label="Learning features">
      <ul className="mx-auto grid w-full max-w-[1180px] grid-cols-2 px-5 py-6 sm:px-8 md:grid-cols-4">
        {strip.map((item, index) => (
          <motion.li
            key={item.label}
            className={`flex flex-col items-center gap-3 px-3 py-3 text-center ${index ? "md:border-l md:border-[#45e5f533]" : ""}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease, delay: index * 0.12 }}
          >
            <motion.span className={accent} whileHover={{ scale: 1.12, y: -3 }}><LineIcon path={item.path} size={34} /></motion.span>
            <span className="text-sm font-semibold !text-white sm:text-base">{item.label}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

function AiTutor() {
  return (
    <section className={band} aria-labelledby="tutor-title">
      <div className={`${inner} grid items-center gap-6 py-10 md:grid-cols-2`}>
        <Reveal className="relative mx-auto aspect-[5/4] w-full max-w-[400px]">
          <Image src="/home/hero-robot-popout.png" alt="The SI Tutor robot, your AI tutor, holding a tablet" fill sizes="(max-width: 768px) 80vw, 480px" className="object-contain drop-shadow-[0_24px_36px_rgba(2,8,23,0.5)]" />
        </Reveal>
        <Reveal>
          <h2 id="tutor-title" className="text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.1] tracking-[-0.02em] !text-white">
            Your <span className={accent}>AI Tutor</span>
          </h2>
          <ul className="mt-4 max-w-lg">
            {tutorSteps.map((step) => (
              <li key={step.label} className="flex items-center gap-5 border-b border-[#45e5f533] py-4 last:border-b-0">
                <span className={accent}><LineIcon path={step.path} size={30} /></span>
                <span className="text-base font-semibold !text-white sm:text-lg">{step.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}


/* ─────────────────────── Why choose SI Tutor ─────────────────────── */

const featureIcons = { clock: Clock, bars: ChartNoAxesColumnIncreasing, book: BookOpen, brain: BrainCircuit } as const;

function DotIcon({ name }: { name: (typeof features)[number]["icon"] }) {
  const Icon = featureIcons[name];
  return <Icon className="h-8 w-8 text-[#45e5f5]" strokeWidth={1.6} aria-hidden="true" />;
}

function WhyChoose() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 lg:py-14" aria-labelledby="why-title">
      <Reveal>
        <h2 id="why-title" className="mx-auto max-w-xl text-center text-[clamp(30px,3.6vw,46px)] font-semibold leading-[1.1] tracking-[-0.04em] text-ink">
          AI-Powered Learning
        </h2>
      </Reveal>
      <div className="mx-auto mt-8 grid max-w-[980px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <motion.article
            key={feature.title}
            className="flex min-h-[180px] flex-col items-center justify-center gap-4 rounded-3xl border p-6 text-center"
            style={{ background: `linear-gradient(170deg, color-mix(in srgb, ${feature.tone} 14%, #0f1d36), #0b1225 75%)`, borderColor: `color-mix(in srgb, ${feature.tone} 24%, transparent)` }}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease, delay: index * 0.1 }}
            whileHover={{ y: -6 }}
          >
            <DotIcon name={feature.icon} />
            <div>
              <h3 className="text-base font-semibold tracking-[-0.02em] !text-[#45e5f5]">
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



function PotentialBanner() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const textY = useTransform(scrollYProgress, [0.2, 0.8], [60, -60]);

  return (
    <section ref={section} className="relative isolate h-[clamp(380px,56vh,520px)] overflow-hidden [mask-image:linear-gradient(180deg,transparent_0%,#000_22%)]" aria-labelledby="potential-title">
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
        <h2 id="potential-title" className="text-[clamp(30px,4.2vw,54px)] font-bold uppercase leading-[1.05] tracking-[-0.035em] !text-white">
          Empower your
          <br />
          <span className="text-[1.3em] leading-none !text-[#45e5f5]">future</span> with <span className="text-[1.3em] leading-none !text-[#45e5f5]">AI</span>
        </h2>
        <p className="mt-4 max-w-none text-[clamp(14px,1.3vw,18px)] leading-relaxed !text-white sm:whitespace-nowrap">
          Learn smarter. Build confidence. Achieve your goals with AI-powered education.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <CtaButton>Explore Our Courses</CtaButton>
        </div>
      </motion.div>
    </section>
  );
}


export function AboutExperience() {
  return (
    <MotionConfig reducedMotion="user">
      <main id="main-content" tabIndex={-1} className={`${styles.aboutPage} overflow-x-clip`}>
        <Hero />
        <div className={styles.patternBand}>
          <Mission />
          <AiTutor />
        </div>
        <FeatureStrip />
        <WhyChoose />
        <PotentialBanner />
      </main>
    </MotionConfig>
  );
}
