"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, PlaneTakeoff, HeartPulse, Headphones, Waves } from "lucide-react";

const fade = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { show: { transition: { staggerChildren: 0.15 } } };

function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf: number;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const stars = Array.from({ length: 220 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.2,
      a: Math.random(),
      speed: Math.random() * 0.003 + 0.001,
      phase: Math.random() * Math.PI * 2,
    }));
    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.016;
      stars.forEach(s => {
        const alpha = 0.25 + 0.5 * Math.sin(t * s.speed * 60 + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-0" />;
}

function OrbLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="orbit-ring h-[520px] w-[520px] rounded-full border border-white/[0.07]" />
        <div className="orbit-ring-slow absolute left-1/2 top-1/2 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]" />
        <div className="absolute left-1/2 top-1/2 h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.025]" />
      </div>
      <div className="animate-float absolute -left-20 top-20 h-80 w-80 rounded-full bg-lime-400/[0.07] blur-3xl" />
      <div className="animate-float-delay absolute -right-10 top-40 h-96 w-96 rounded-full bg-fuchsia-500/[0.09] blur-3xl" />
      <div className="animate-glow absolute bottom-20 left-1/3 h-64 w-64 rounded-full bg-cyan-400/[0.07] blur-3xl" />
    </div>
  );
}

function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <StarField />
      <OrbLayer />

      <motion.div style={{ y, opacity }} className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
          <div className="righteous-font mb-6 text-[clamp(72px,14vw,160px)] leading-none tracking-tight text-white drop-shadow-[0_0_60px_rgba(255,255,255,0.15)]">
            fourtee2
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 max-w-sm text-sm uppercase tracking-[0.35em] text-white/50"
        >
          One brand. Three worlds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a href="#worlds" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]">
            Enter the gateway <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#founding" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10">
            The origin
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="scroll-indicator h-12 w-[1px] bg-gradient-to-b from-white/0 via-white/40 to-white/0" />
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/30">scroll</span>
      </motion.div>
    </section>
  );
}

function FoundingSection() {
  return (
    <section id="founding" className="relative overflow-hidden border-t border-white/10 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,70,239,0.06),transparent_65%)]" />
      <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="space-y-8">
          <motion.p variants={fade} className="text-xs uppercase tracking-[0.4em] text-white/35">
            founding story
          </motion.p>
          <motion.h2 variants={fade} className="text-4xl font-black uppercase leading-tight md:text-6xl">
            Started in the quiet<br />between ideas.
          </motion.h2>
          <motion.p variants={fade} className="mx-auto max-w-2xl text-base leading-8 text-white/60">
            fourtee2 didn't arrive like a launch. It drifted in like a transmission from somewhere larger — a name held together by instinct, design and the need to make separate worlds feel connected.
            First came travel. Then sound. Then the self.
          </motion.p>
          <motion.p variants={fade} className="mx-auto max-w-xl text-sm leading-7 text-white/40">
            A constellation brand — sharp, flexible, slightly mysterious — built to open doors without explaining everything at once.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

const worlds = [
  {
    id: "travel",
    name: "fourtee2travel",
    sub: "Flight. Hotel. Car. SIM. Insurance.",
    body: "A global search engine hunting the cheapest travel necessities across white-labelled partners — all under the fourtee2 brand.",
    accent: "lime",
    from: "from-lime-400",
    via: "via-emerald-400",
    to: "to-cyan-400",
    glow: "rgba(163,230,53,0.15)",
    icon: PlaneTakeoff,
    href: "#travel",
  },
  {
    id: "music",
    name: "4[music]2",
    sub: "Stories into sound.",
    body: "A collective of producers and sonic architects building soundtracks for the things people almost said.",
    accent: "fuchsia",
    from: "from-fuchsia-500",
    via: "via-violet-500",
    to: "to-cyan-400",
    glow: "rgba(217,70,239,0.15)",
    icon: Headphones,
    href: "#music",
  },
  {
    id: "you",
    name: "4[you]2",
    sub: "Health and wellbeing.",
    body: "A space built entirely around you. Still forming. More coming soon.",
    accent: "sky",
    from: "from-sky-400",
    via: "via-cyan-400",
    to: "to-emerald-400",
    glow: "rgba(56,189,248,0.15)",
    icon: HeartPulse,
    href: "#you",
    soon: true,
  },
];

function WorldCard({ world, index }: { world: typeof worlds[0]; index: number }) {
  const Icon = world.icon;
  return (
    <motion.a
      href={world.href}
      variants={fade}
      className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 transition-all duration-700 hover:border-white/20 hover:bg-white/[0.07]"
      style={{ boxShadow: `0 0 0px 0px ${world.glow}` }}
      whileHover={{ y: -6, boxShadow: `0 20px 60px -10px ${world.glow}` }}
    >
      <div className={`pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-br ${world.from} ${world.via} ${world.to} opacity-0 transition-opacity duration-700 group-hover:opacity-[0.06]`} />
      <div className={`mb-6 inline-flex w-fit rounded-2xl bg-gradient-to-br ${world.from} ${world.via} ${world.to} p-3 text-black`}>
        <Icon className="h-6 w-6" />
      </div>
      <div className="righteous-font text-3xl md:text-4xl">{world.name}</div>
      <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/40">{world.sub}</p>
      <p className="mt-4 flex-1 text-sm leading-7 text-white/60">{world.body}</p>
      <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-white/70 transition-all group-hover:text-white">
        {world.soon ? <span className="rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.25em]">Coming soon</span> : <><span>Explore</span><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" /></>}
      </div>
    </motion.a>
  );
}

function WorldsSection() {
  return (
    <section id="worlds" className="relative border-t border-white/10 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,rgba(255,255,255,0.03),transparent)]" />
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
          <motion.p variants={fade} className="mb-2 text-xs uppercase tracking-[0.4em] text-white/35">the three worlds</motion.p>
          <motion.h2 variants={fade} className="mb-14 text-4xl font-black uppercase md:text-6xl">Where fourtee2 lives.</motion.h2>
          <motion.div variants={stagger} className="grid gap-5 md:grid-cols-3">
            {worlds.map((w, i) => <WorldCard key={w.id} world={w} index={i} />)}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function MusicSection() {
  return (
    <section id="music-detail" className="relative overflow-hidden border-t border-white/10 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(217,70,239,0.1),transparent_55%)]" />
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <motion.p variants={fade} className="text-xs uppercase tracking-[0.4em] text-fuchsia-300/70">4[music]2</motion.p>
            <motion.h2 variants={fade} className="text-4xl font-black uppercase leading-tight md:text-6xl">
              A collective that writes<br />in shadows.
            </motion.h2>
            <motion.p variants={fade} className="text-base leading-8 text-white/60">
              They didn't start as a brand. They started as fragments — a voice memo after midnight, a loop that wouldn't let go. Out of that drift came 4[music]2.
            </motion.p>
            <motion.div variants={fade} className="grid grid-cols-3 gap-3 pt-2">
              {["Late-night sketches.", "Half-remembered stories.", "Signals from the in-between."].map(m => (
                <div key={m} className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-4 text-[11px] uppercase tracking-[0.2em] text-white/45 text-center leading-5">{m}</div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={fade} className="rounded-[2rem] border border-fuchsia-500/20 bg-white/[0.04] p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">playlist</p>
                <h3 className="righteous-font mt-1.5 text-2xl">suno mix</h3>
              </div>
              <Waves className="h-6 w-6 text-fuchsia-400" />
            </div>
            <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/30">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,70,239,0.2),transparent_55%)]" />
              <div className="z-10 space-y-2 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5">
                  <Waves className="h-5 w-5 text-white/50" />
                </div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Suno embed coming</p>
              </div>
              <div className="sound-bars absolute bottom-5 left-1/2 flex -translate-x-1/2 items-end gap-1">
                {[3, 5, 8, 6, 9, 4, 7, 5, 3].map((h, i) => (
                  <div key={i} className="sound-bar w-1 rounded-full bg-fuchsia-400/50" style={{ height: `${h * 3}px`, animationDelay: `${i * 0.12}s` }} />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function YouSection() {
  return (
    <section id="you-detail" className="relative overflow-hidden border-t border-white/10 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.08),transparent_55%)]" />
      <div className="mx-auto max-w-7xl px-6 text-center md:px-10">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="space-y-6">
          <motion.p variants={fade} className="text-xs uppercase tracking-[0.4em] text-sky-300/70">4[you]2</motion.p>
          <motion.h2 variants={fade} className="text-4xl font-black uppercase md:text-6xl">For you. About you. Around you.</motion.h2>
          <motion.p variants={fade} className="mx-auto max-w-lg text-base leading-8 text-white/50">
            A space for health, balance and wellbeing — still forming, still private, still in motion.
          </motion.p>
          <motion.div variants={fade}>
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-300/10 px-6 py-3 text-sm uppercase tracking-[0.3em] text-sky-200/70">
              Coming soon
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function IndexPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#07070a] text-white">
      <header className="fixed top-0 z-50 w-full border-b border-white/[0.07] bg-[#07070a]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#" className="righteous-font text-2xl tracking-wide">fourtee2</a>
          <nav className="hidden items-center gap-6 text-xs uppercase tracking-[0.28em] text-white/50 md:flex">
            <a href="#worlds" className="transition-colors hover:text-white">Worlds</a>
            <a href="#founding" className="transition-colors hover:text-white">Story</a>
            <a href="#music-detail" className="transition-colors hover:text-white">Music</a>
          </nav>
          <a href="#worlds" className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white backdrop-blur-sm transition-all hover:bg-white/10">
            Enter
          </a>
        </div>
      </header>

      <HeroSection />
      <FoundingSection />
      <WorldsSection />
      <MusicSection />
      <YouSection />

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 text-sm text-white/35 md:flex-row md:items-center md:justify-between md:px-10">
          <span className="righteous-font text-white/70">fourtee2</span>
          <span className="tracking-widest">fourtee2travel &nbsp;·&nbsp; 4[music]2 &nbsp;·&nbsp; 4[you]2</span>
        </div>
      </footer>
    </div>
  );
}
