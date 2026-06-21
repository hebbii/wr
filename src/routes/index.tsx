import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Activity, Bluetooth, Droplet, Bell, Flame, BatteryCharging, Heart,
  Dumbbell, Footprints, Bike, Trophy, Sparkles, ArrowRight, Check, Star,
  Apple, Play, Smartphone, MapPin, Plus, RotateCcw, Gauge, Thermometer, Watch, Waves, Target, Zap,
  Bot, MessageCircle, Send, BrainCircuit,
} from "lucide-react";

const bottleHero = { url: "/images/satis-bottle-1.png" };
const bottleOpen = { url: "/images/satis-bottle-3.png" };
const bottleRun = { url: "/images/satis-bottle-2.png" };
import { useI18n, Modal } from "@/lib/i18n";
import { SiteNav, SiteFooter } from "@/components/SiteNav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Satis Aqua — Hydration. Smarter than ever." },
      { name: "description", content: "Satis Aqua: the intelligent water bottle that analyzes, optimizes and supports your daily hydration goal." },
      { property: "og:title", content: "Satis Aqua — Smart Water Bottle" },
      { property: "og:description", content: "Hydration. Smarter than ever." },
      { property: "og:image", content: bottleHero.url },
      { property: "og:type", content: "product" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});

/* ---------- Reveal on scroll ---------- */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setVisible(true), io.disconnect()),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: "opacity 900ms cubic-bezier(.2,.8,.2,1), transform 900ms cubic-bezier(.2,.8,.2,1)",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const { t, lang } = useI18n();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [liveCount, setLiveCount] = useState(12847);
  const H = lang === "de" ? heroDe : heroEn;

  useEffect(() => {
    const id = window.setInterval(() => setLiveCount((n) => n + Math.floor(Math.random() * 7) + 1), 1600);
    return () => window.clearInterval(id);
  }, []);

  const move = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
    setTilt({ x, y });
  };

  return (
    <section id="top" onMouseMove={move} onMouseLeave={() => setTilt({ x: 0, y: 0 })} className="hero-bg relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="water-parallax pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-aqua/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 rounded-full bg-[oklch(0.65_0.13_210/.25)] blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-aqua-deep" />
            {t.hero.badge}
          </span>
          <h1 className="mt-6 text-5xl leading-[1.02] md:text-7xl">
            {t.hero.title1} <br />
            <span className="text-gradient italic">{t.hero.title2}</span> {t.hero.title3}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">{t.hero.desc}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/order" className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90">
              {t.hero.order}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <a href="#features" className="group inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium text-foreground transition hover:bg-white">
              {t.hero.discover}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <div className="flex -space-x-2">
              {["A","B","C","D"].map((x, i) => <div key={x} className="grid h-9 w-9 place-items-center rounded-full border-2 border-background bg-[var(--gradient-aqua)] text-xs font-bold text-white">{x}</div>)}
            </div>
            <div className="text-sm"><div className="font-semibold">{H.trusted}</div><div className="text-muted-foreground">{H.worldwide}</div></div>
          </div>
          <div className="mt-7 inline-flex items-center gap-4 rounded-3xl glass p-5">
            <Droplet className="h-7 w-7 text-aqua-deep" />
            <div><div className="text-xs text-muted-foreground">{H.liveHydrating}</div><div className="text-3xl font-semibold tabular-nums">{liveCount.toLocaleString()}</div></div>
            <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-aqua/20 px-2 py-1 text-[10px] font-semibold text-aqua-deep"><span className="h-2 w-2 rounded-full bg-aqua-deep animate-pulse" /> Live</span>
          </div>
        </div>

        <div className="relative mx-auto h-[580px] w-full max-w-md [perspective:1000px]">
          <div className="absolute inset-x-10 bottom-8 h-40 rounded-[50%] bg-aqua/40 blur-3xl" />
          <HydrationCard className="right-0 top-20" icon={<Droplet className="h-5 w-5" />} title={H.intake} value="1.82 L" sub="/ 2.5 L" />
          <HydrationCard className="left-0 top-48" icon={<Activity className="h-5 w-5" />} title={H.score} value="86" sub="/100" />
          <HydrationCard className="right-3 bottom-28" icon={<Bell className="h-5 w-5" />} title={H.reminder} value="250 ml" sub={H.in20} />
          <img src="/images/satis-bottle-reference.png" alt="Satis Aqua Smart Water Bottle" style={{ transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }} className="relative z-10 mx-auto h-full w-auto drop-shadow-[0_40px_60px_oklch(0.4_0.1_220/.25)] transition-transform duration-200 will-change-transform" />
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 text-center text-xs text-muted-foreground">{H.move}</div>
        </div>
      </div>
    </section>
  );
}

function HydrationCard({ className, icon, title, value, sub }: { className: string; icon: React.ReactNode; title: string; value: string; sub: string }) {
  return <div className={`absolute z-20 w-40 rounded-3xl glass p-4 animate-float ${className}`}><div className="flex items-center gap-2 text-aqua-deep">{icon}<span className="text-xs text-muted-foreground">{title}</span></div><div className="mt-2 text-2xl font-semibold">{value} <span className="text-xs text-muted-foreground">{sub}</span></div></div>;
}

const heroEn = { trusted: "Trusted by 50,000+ athletes", worldwide: "worldwide · demo stat", liveHydrating: "Bottles hydrating right now", intake: "Today’s intake", score: "Hydration score", reminder: "Smart reminder", in20: "in 20 min", move: "Move your mouse to rotate" };
const heroDe = { trusted: "Vertraut von 50.000+ Athleten", worldwide: "weltweit · Demo-Wert", liveHydrating: "Flaschen hydratisieren gerade", intake: "Heute getrunken", score: "Hydration Score", reminder: "Smart Reminder", in20: "in 20 min", move: "Bewege die Maus zum Drehen" };

function FloatingTag({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div className={`absolute z-20 inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-medium animate-float ${className}`}
      style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- Science (Why Satis Aqua) ---------- */
function Science() {
  const { t } = useI18n();
  return (
    <section id="science" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.science.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.science.title1}<span className="text-gradient italic">{t.science.title2}</span>
            </h2>
            <p className="mt-4 text-muted-foreground">{t.science.desc}</p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.science.stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 80}>
              <div className="relative h-full overflow-hidden rounded-3xl glass p-6">
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-aqua/20 blur-2xl" />
                <div className="text-4xl font-semibold text-gradient">{s.v}</div>
                <div className="mt-3 text-sm leading-snug">{s.l}</div>
                <div className="mt-3 text-[10px] uppercase tracking-wider text-muted-foreground">{s.s}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Features ---------- */
const featureIcons = [Droplet, Bluetooth, Activity, Bell, Flame, BatteryCharging];

function Features() {
  const { t } = useI18n();
  return (
    <section id="features" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.features.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.features.title1} <span className="text-gradient italic">{t.features.title2}</span>
            </h2>
            <p className="mt-4 text-muted-foreground">{t.features.desc}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[Droplet, Bluetooth, Gauge, Bell, Flame, BatteryCharging].map((Icon, i) => (
                <span key={i} className="grid h-10 w-10 place-items-center rounded-2xl glass text-aqua-deep">
                  <Icon className="h-5 w-5" />
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f, i) => {
            const Icon = featureIcons[i];
            return (
              <Reveal key={f.t} delay={i * 80}>
                <div className="group relative h-full overflow-hidden rounded-3xl glass p-7 transition duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-float)]">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--gradient-aqua)] text-white shadow-[0_8px_24px_-8px_oklch(0.55_0.14_215/.6)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{f.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-aqua/20 blur-2xl transition duration-500 group-hover:bg-aqua/40" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Athletes ---------- */
const sportIcons = [Dumbbell, Footprints, Heart, Bike, Trophy, Activity];

function Athletes() {
  const { t } = useI18n();
  return (
    <section id="athletes" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,oklch(0.92_0.05_200/.5),transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-aqua/20 blur-3xl" />
            <img src={bottleRun.url} alt="Satis Aqua" className="relative rounded-[2rem] shadow-[var(--shadow-float)]" loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.athletes.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.athletes.title1} <span className="text-gradient italic">{t.athletes.title2}</span>
            </h2>
            <p className="mt-5 text-muted-foreground">{t.athletes.desc}</p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {t.athletes.sports.map((label, i) => {
                const Icon = sportIcons[i];
                return (
                  <div key={label} className="flex flex-col items-center gap-2 rounded-2xl glass py-5 transition hover:-translate-y-0.5">
                    <Icon className="h-5 w-5 text-aqua-deep" />
                    <span className="text-xs font-medium">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Integrations ---------- */
const integrations = [
  { name: "Apple Health", sub: "iOS · HealthKit", Icon: Apple },
  { name: "Samsung Health", sub: "Android", Icon: Smartphone },
  { name: "Google Fit", sub: "Wear OS", Icon: Activity },
  { name: "Strava", sub: "Activities", Icon: MapPin },
];

function Integrations() {
  const { t } = useI18n();
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.integrations.kicker}</p>
            <h2 className="mt-3 text-3xl md:text-4xl">
              {t.integrations.title1} <span className="text-gradient italic">{t.integrations.title2}</span>
            </h2>
            <p className="mt-4 text-muted-foreground">{t.integrations.desc}</p>
            <div className="mt-6 flex justify-center gap-3">
              {[Apple, Smartphone, Activity, Watch].map((Icon, i) => (
                <span key={i} className="grid h-11 w-11 place-items-center rounded-2xl glass text-aqua-deep">
                  <Icon className="h-5 w-5" />
                </span>
              ))}
            </div>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {integrations.map((i, idx) => (
            <Reveal key={i.name} delay={idx * 80}>
              <div className="rounded-2xl glass p-6 text-center transition hover:-translate-y-0.5">
                <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-[var(--gradient-aqua)] text-white">
                  <i.Icon className="h-5 w-5" />
                </div>
                <div className="mt-4 font-semibold">{i.name}</div>
                <div className="text-xs text-muted-foreground">{i.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- App Showcase (static mockup) ---------- */
const APP_DEMO_URL = "https://app.bilt.me/project/4f50550f-218a-4186-b6d7-990115b57063/preview";
function AppShowcase() {
  const { t } = useI18n();
  return (
    <section id="app" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,oklch(0.88_0.07_220/.4),transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        <Reveal>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.app.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">{t.app.title1} <span className="text-gradient italic">{t.app.title2}</span></h2>
            <p className="mt-5 text-muted-foreground">{t.app.desc}</p>
            <ul className="mt-8 space-y-3 text-sm">
              {t.app.bullets.map((b) => <li key={b} className="flex items-center gap-3"><span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--gradient-aqua)] text-white"><Check className="h-3 w-3" /></span>{b}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={APP_DEMO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-90">
                <Apple className="h-5 w-5" /><span className="font-semibold">{t.app.appStore}</span>
              </a>
              <a href={APP_DEMO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-90">
                <Play className="h-5 w-5" /><span className="font-semibold">{t.app.playStore}</span>
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={140}><PhoneMockup fill={68} drank={1360} /></Reveal>
      </div>
    </section>
  );
}

function PhoneMockup({ fill, drank, streak = 12 }: { fill: number; drank: number; streak?: number }) {
  const { t } = useI18n();
  const goal = 2000;
  const pct = Math.min(100, Math.round((drank / goal) * 100));
  return (
    <div className="relative mx-auto w-[300px]">
      <div className="absolute -inset-10 rounded-[3rem] bg-aqua/30 blur-3xl" />
      <div className="relative rounded-[2.6rem] bg-foreground p-2 shadow-[var(--shadow-float)]">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-background">
          <div className="mx-auto mt-2 h-5 w-24 rounded-full bg-foreground" />
          <div className="p-5 pt-4">
            <div className="flex items-center justify-between text-[10px] text-muted-foreground">
              <span>{t.app.today}</span>
              <span className="inline-flex items-center gap-1">
                <Flame className="h-3 w-3 text-aqua-deep" /> {streak}d
              </span>
            </div>
            <div className="mt-3 text-2xl font-semibold tracking-tight">{t.app.hi}</div>
            <div className="text-xs text-muted-foreground">
              {drank >= goal ? t.demo.done : `${goal - drank} ml ${t.demo.remaining.toLowerCase()}`}
            </div>
            <div className="relative mx-auto my-6 h-44 w-44">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                <circle cx="60" cy="60" r="52" fill="none" stroke="oklch(0.92 0.012 220)" strokeWidth="10" />
                <circle cx="60" cy="60" r="52" fill="none" stroke="url(#grad)" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={`${(pct / 100) * 326.7} 326.7`}
                  style={{ transition: "stroke-dasharray 600ms cubic-bezier(.2,.8,.2,1)" }} />
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="oklch(0.55 0.14 215)" />
                    <stop offset="100%" stopColor="oklch(0.78 0.13 195)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <div className="text-3xl font-semibold tabular-nums">{drank}</div>
                  <div className="text-[10px] text-muted-foreground">{t.app.of}</div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-secondary p-3">
              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span>{t.app.live}</span>
                <span className="inline-flex items-center gap-1">
                  <Bluetooth className="h-3 w-3 text-aqua-deep" /> {t.app.connected}
                </span>
              </div>
              <div className="relative mt-2 h-3 overflow-hidden rounded-full bg-background">
                <div className="absolute inset-y-0 left-0 rounded-full bg-[var(--gradient-aqua)] transition-all duration-500" style={{ width: `${fill}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Fake AI Coach Conversation ---------- */
function AICoach() {
  const { lang } = useI18n();
  const copy = lang === "de" ? {
    kicker: "KI Coach",
    title1: "Dein smarter", title2: "Hydration Coach",
    desc: "Eine Vorschau, wie die App deine Trinkmenge analysiert und dir einfache Empfehlungen gibt.",
    you: "Ich habe heute Fußballtraining. Wie viel sollte ich trinken?",
    ai1: "Dein Tagesziel wird für heute leicht erhöht: 2,8 L, weil Sportmodus aktiv ist.",
    ai2: "Du bist aktuell 420 ml hinter dem Plan. Trink in den nächsten 45 Minuten ungefähr 350 ml.",
    ai3: "Satis Aqua erinnert dich automatisch, wenn dein Tempo wieder zu niedrig wird.",
    status: "Live Empfehlung · Demo",
    chips: ["Sportmodus", "350 ml jetzt", "Ziel: 2,8 L"],
  } : {
    kicker: "AI Coach",
    title1: "Your smart", title2: "hydration coach",
    desc: "A preview of how the app can analyze your intake and turn it into simple recommendations.",
    you: "I have football training today. How much should I drink?",
    ai1: "Your daily goal is slightly increased to 2.8 L because Sport Mode is active.",
    ai2: "You are currently 420 ml behind schedule. Drink around 350 ml in the next 45 minutes.",
    ai3: "Satis Aqua will remind you automatically if your pace drops again.",
    status: "Live recommendation · demo",
    chips: ["Sport Mode", "350 ml now", "Goal: 2.8 L"],
  };

  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_50%,oklch(0.78_0.13_195/.18),transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        <Reveal>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{copy.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">{copy.title1} <span className="text-gradient italic">{copy.title2}</span></h2>
            <p className="mt-5 max-w-lg text-muted-foreground">{copy.desc}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {copy.chips.map((chip) => (
                <span key={chip} className="rounded-full glass px-4 py-2 text-xs font-medium text-aqua-deep">{chip}</span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mx-auto w-full max-w-md rounded-[2rem] glass p-5 shadow-[var(--shadow-float)]">
            <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-aqua/20 blur-3xl" />
            <div className="flex items-center justify-between border-b border-border/60 pb-4">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--gradient-aqua)] text-white"><Bot className="h-5 w-5" /></span>
                <div>
                  <div className="font-semibold">Satis AI Coach</div>
                  <div className="text-xs text-muted-foreground">{copy.status}</div>
                </div>
              </div>
              <BrainCircuit className="h-5 w-5 text-aqua-deep" />
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="ml-auto max-w-[85%] rounded-3xl rounded-br-md bg-foreground px-4 py-3 text-background shadow-lg">
                <div className="mb-1 flex items-center gap-2 text-xs text-background/60"><MessageCircle className="h-3.5 w-3.5" /> You</div>
                {copy.you}
              </div>
              {[copy.ai1, copy.ai2, copy.ai3].map((msg, i) => (
                <div key={msg} className="max-w-[88%] rounded-3xl rounded-bl-md bg-background/80 px-4 py-3 shadow-sm animate-fade-up" style={{ animationDelay: `${i * 140}ms` }}>
                  <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground"><Bot className="h-3.5 w-3.5 text-aqua-deep" /> Satis Aqua</div>
                  {msg}
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-full bg-background/80 p-2 pl-4 text-xs text-muted-foreground">
              <span className="flex-1">{lang === "de" ? "Frage den Coach..." : "Ask the coach..."}</span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--gradient-aqua)] text-white"><Send className="h-3.5 w-3.5" /></span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Details ---------- */
function Details() {
  const { t } = useI18n();
  return (
    <section id="details" className="py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-[oklch(0.88_0.07_220/.6)] blur-3xl" />
            <img src={bottleOpen.url} alt="Satis Aqua" className="relative rounded-[2rem] shadow-[var(--shadow-float)]" loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.details.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.details.title1} <span className="text-gradient italic">{t.details.title2}</span>
            </h2>
            <p className="mt-5 text-muted-foreground">{t.details.desc}</p>
            <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
              {t.details.specs.map((s) => (
                <div key={s} className="flex items-start gap-2">
                  <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[var(--gradient-aqua)] text-white">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {s}
                </div>
              ))}
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 text-center">
              {t.details.stats.map((s) => (
                <div key={s.l} className="rounded-2xl glass p-4">
                  <div className="text-2xl font-semibold tracking-tight text-gradient">{s.v}</div>
                  <div className="text-xs text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function Testimonials() {
  const { t } = useI18n();
  return (
    <section className="py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.testimonials.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.testimonials.title1} <span className="text-gradient italic">{t.testimonials.title2}</span>
            </h2>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.testimonials.reviews.map((r, i) => (
            <Reveal key={r.n} delay={i * 100}>
              <div className="h-full rounded-3xl glass p-7">
                <div className="flex gap-1 text-aqua-deep">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-base leading-relaxed">„{r.q}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <img
                    src={`https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(r.n)}&backgroundColor=b6e3f4,c0eaff,d0f4ee&radius=50`}
                    alt={r.n}
                    className="h-11 w-11 rounded-full bg-white object-cover ring-2 ring-white/80 shadow"
                  />
                  <div>
                    <div className="text-sm font-semibold">{r.n}</div>
                    <div className="text-xs text-muted-foreground">{r.r}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */
function CTA() {
  const { t, lang } = useI18n();
  return (
    <section id="cta" className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-foreground p-10 text-background md:p-16">
            <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-aqua/40 blur-3xl" />
            <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[oklch(0.55_0.14_215/.4)] blur-3xl" />
            <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-4xl md:text-6xl">
                  {t.cta.title1} <span className="italic text-aqua">{t.cta.title2}</span>
                </h2>
                <p className="mt-4 max-w-xl text-base text-background/70">{t.cta.desc}</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="text-2xl font-semibold text-aqua">69,99 €</span>
                  <span className="text-sm text-background/60">{lang === "de" ? "Premium Smart-Bottle Demo" : "Premium smart bottle demo"}</span>
                </div>
              </div>
              <Link to="/order" className="group inline-flex items-center gap-3 rounded-full bg-aqua px-7 py-4 text-sm font-medium text-foreground transition hover:bg-white">
                {t.cta.button}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AmbientWaterBackground() {
  return (
    <div className="ambient-water pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <span className="bubble b1" />
      <span className="bubble b2" />
      <span className="bubble b3" />
      <span className="bubble b4" />
      <span className="bubble b5" />
    </div>
  );
}

function Landing() {
  return (
    <main className="relative">
      <AmbientWaterBackground />
      <SiteNav />
      <Hero />
      <Science />
      <Features />
      <Athletes />
      <Integrations />
      <AppShowcase />
      <AICoach />
      <Details />
      <Testimonials />
      <CTA />
      <SiteFooter />
    </main>
  );
}
