import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import type { InputHTMLAttributes } from "react";
import { ArrowLeft, BatteryCharging, Bluetooth, CheckCircle2, CreditCard, Cpu, Droplet, Lock, Minus, Plus, Radio, ShieldCheck, Wallet, Zap } from "lucide-react";
import { useI18n, COUNTRY_CODES, SHIPPING, type CountryCode } from "@/lib/i18n";
import { SiteNav, SiteFooter } from "@/components/SiteNav";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Satis Aqua — Order" },
      { name: "description", content: "Order the Satis Aqua smart bottle demo." },
    ],
  }),
  component: OrderPage,
});

const UNIT_PRICE = 69.99;
type PayState = "idle" | "verifying" | "done";
type Step = "address" | "payment" | "review";

function detectCardType(value: string) {
  const n = value.replace(/\D/g, "");
  if (/^4/.test(n)) return "Visa";
  if (/^(5[1-5]|2(2[2-9]|[3-6]|7[01]|720))/.test(n)) return "Mastercard";
  if (/^3[47]/.test(n)) return "American Express";
  if (/^(6011|65|64[4-9])/.test(n)) return "Discover";
  if (/^(50|5[6-9]|6)/.test(n)) return "Maestro";
  return n.length ? "Other card" : "Detecting...";
}

function formatCard(value: string) {
  return value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
}

function OrderPage() {
  const { t, lang } = useI18n();
  const L = lang === "de" ? deOrder : enOrder;
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [country, setCountry] = useState<CountryCode>("de");
  const [card, setCard] = useState("");
  const [step, setStep] = useState<Step>("address");
  const [payState, setPayState] = useState<PayState>("idle");

  const subtotal = useMemo(() => UNIT_PRICE * qty, [qty]);
  const shipping = SHIPPING[country] ?? 9.99;
  const total = subtotal + shipping;
  const fmt = (n: number) => n.toFixed(2).replace(".", ",") + " €";
  const cardType = detectCardType(card);

  const startDemoPayment = () => {
    setStep("review");
    setPayState("verifying");
    window.setTimeout(() => setPayState("done"), 1700);
  };

  return (
    <main className="relative min-h-screen overflow-hidden pt-28 pb-20">
      <SiteNav variant="page" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(60%_60%_at_50%_0%,oklch(0.88_0.07_220/.6),transparent)]" />
      <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-aqua/30 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4">
        <button onClick={() => navigate({ to: "/" })} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> {t.order.back}
        </button>

        <div className="mt-7 grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{L.secureDemo}</p>
            <h1 className="mt-2 text-4xl md:text-6xl">{t.order.title}</h1>
            <p className="mt-3 max-w-2xl text-muted-foreground">{L.subtitle}</p>
          </div>
          <div className="rounded-3xl glass p-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 font-medium text-foreground"><ShieldCheck className="h-4 w-4 text-aqua-deep" /> {L.demoSafe}</div>
            <p className="mt-1 max-w-xs text-xs">{L.globalNotice}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.12fr_.88fr]">
          <form onSubmit={(e) => { e.preventDefault(); startDemoPayment(); }} autoComplete="off" className="space-y-6">
            <section className="rounded-3xl glass p-7">
              <CheckoutSteps step={step} labels={L.steps} />
              <h2 className="mt-8 text-xl font-semibold">{t.order.address}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{L.addressIntro}</p>
              <Notice text={t.order.demoNotice} />

              <div className="mt-6 grid gap-4 sm:grid-cols-6">
                <Field label={t.order.first} name="first" required className="sm:col-span-3" />
                <Field label={t.order.last} name="last" required className="sm:col-span-3" />
                <Field label={t.order.email} type="email" name="email" required className="sm:col-span-6" />
                <Field label={t.order.street} name="street" required className="sm:col-span-6" />
                <Field label={t.order.zip} name="zip" required className="sm:col-span-2" />
                <Field label={t.order.city} name="city" required className="sm:col-span-4" />
                <label className="sm:col-span-6 text-sm">
                  <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{t.order.country}</span>
                  <select value={country} onChange={(e) => setCountry(e.target.value as CountryCode)} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-aqua-deep">
                    {COUNTRY_CODES.map((code) => <option key={code} value={code}>{t.order.countries[code]} — {fmt(SHIPPING[code])}</option>)}
                  </select>
                </label>
              </div>

              {step === "address" && (
                <button type="button" onClick={() => setStep("payment")} className="mt-7 w-full rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90">
                  {L.continuePayment}
                </button>
              )}
            </section>

            {step !== "address" && (
              <section className="rounded-3xl glass p-7 animate-fade-up">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold">{t.order.payment}</h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-[10px] font-medium text-muted-foreground"><Lock className="h-3 w-3" /> Demo only</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{L.paymentIntro}</p>
                <Notice text={t.order.paymentNotice} />

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <button type="button" onClick={startDemoPayment} className="rounded-2xl bg-[#ffc439] px-4 py-3 text-sm font-semibold text-[#003087] transition hover:-translate-y-0.5">{L.payPaypal}</button>
                  <button type="button" onClick={startDemoPayment} className="rounded-2xl bg-foreground px-4 py-3 text-sm font-semibold text-background transition hover:-translate-y-0.5">{L.payGoogle}</button>
                  <button type="button" onClick={startDemoPayment} className="rounded-2xl bg-foreground px-4 py-3 text-sm font-semibold text-background transition hover:-translate-y-0.5">{L.payApple}</button>
                </div>

                <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-background/80 p-5">
                  <div className="relative mb-5 overflow-hidden rounded-3xl bg-foreground p-5 text-background">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-aqua/40 blur-2xl" />
                    <div className="relative flex items-center justify-between text-xs text-background/70">
                      <span>{cardType}</span><CreditCard className="h-5 w-5" />
                    </div>
                    <div className="relative mt-8 font-mono text-lg tracking-widest">{card || "•••• •••• •••• ••••"}</div>
                    <div className="relative mt-6 flex justify-between text-xs text-background/70"><span>{L.cardholder}</span><span>{L.demoCard}</span></div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-6">
                    <Field label={t.order.cardName} name="cardName" className="sm:col-span-6" />
                    <Field label={t.order.cardNumber} name="cardNumber" inputMode="numeric" value={card} onChange={(e) => setCard(formatCard(e.target.value))} placeholder="4242 4242 4242 4242" className="sm:col-span-6" />
                    <Field label={t.order.expiry} name="expiry" placeholder="MM/YY" className="sm:col-span-3" />
                    <Field label={t.order.cvc} name="cvc" inputMode="numeric" placeholder="123" className="sm:col-span-3" />
                  </div>
                </div>

                <button type="submit" className="mt-7 w-full rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90">{t.order.place}</button>
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground"><Wallet className="h-4 w-4" /> {t.order.checkoutDemo}</div>
              </section>
            )}
          </form>

          <aside className="space-y-6">
            <section className="rounded-3xl glass p-7">
              <h2 className="text-lg font-semibold">{t.order.summary}</h2>
              <div className="mt-5 flex gap-4 rounded-3xl bg-background/70 p-4">
                <div className="grid h-32 w-24 shrink-0 place-items-center rounded-2xl bg-secondary">
                  <img src="/images/satis-bottle-reference.png" alt="Satis Aqua bottle" className="h-28 w-auto object-contain" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold">Satis Aqua Smart Bottle</div>
                  <div className="mt-1 text-xs text-muted-foreground">{L.productSub}</div>
                  <div className="mt-4 flex items-center gap-2">
                    <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="grid h-8 w-8 place-items-center rounded-full bg-secondary"><Minus className="h-3 w-3" /></button>
                    <span className="w-7 text-center text-sm">{qty}</span>
                    <button type="button" onClick={() => setQty(qty + 1)} className="grid h-8 w-8 place-items-center rounded-full bg-secondary"><Plus className="h-3 w-3" /></button>
                  </div>
                </div>
              </div>
              <Row label={t.order.subtotal} value={fmt(subtotal)} />
              <Row label={t.order.ship} value={fmt(shipping)} />
              <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3 text-base font-semibold">
                <span>{t.order.total}</span><span className="text-gradient">{fmt(total)}</span>
              </div>
            </section>

            <XRayShowcase lang={lang} />
          </aside>
        </div>
      </div>

      <PaymentDemoModal state={payState} onClose={() => setPayState("idle")} verifying={t.order.verifying} doneTitle={t.order.demoTitle} doneBody={t.order.demoBody} ok={t.order.ok} />
      <SiteFooter />
    </main>
  );
}

function CheckoutSteps({ step, labels }: { step: Step; labels: string[] }) {
  const current = step === "address" ? 0 : step === "payment" ? 1 : 2;
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {labels.map((label, i) => (
        <div key={label} className={`rounded-2xl border p-3 text-xs ${i <= current ? "border-aqua-deep bg-aqua/10 text-foreground" : "border-border bg-background/60 text-muted-foreground"}`}>
          <span className="mr-2 inline-grid h-6 w-6 place-items-center rounded-full bg-background font-semibold">{i + 1}</span>{label}
        </div>
      ))}
    </div>
  );
}

function XRayShowcase({ lang }: { lang: "de" | "en" }) {
  const [xray, setXray] = useState(true);
  const parts = lang === "de" ? [
    ["Sensoren", "Erkennen Füllstand, Trinkmenge und Nutzungsrhythmus."],
    ["Batterie", "Langlebiges Akkumodul für den Alltag."],
    ["Bluetooth-Modul", "Synchronisiert die Flasche mit der App-Demo."],
    ["Trinkhalm-System", "Sauberer Flow durch den geöffneten Deckel."],
    ["Ladespule", "Induktives Laden über die Station."],
    ["LED-Ring", "Zeigt Status, Reminder und Fortschritt."],
  ] : [
    ["Sensors", "Track fill level, intake and drinking rhythm."],
    ["Battery", "Long-lasting power module for daily use."],
    ["Bluetooth Module", "Syncs the bottle with the app demo."],
    ["Straw System", "Clean flow through the opened cap."],
    ["Charging Coil", "Wireless charging through the dock."],
    ["LED Ring", "Shows status, reminders and progress."],
  ];
  const icons = [Droplet, BatteryCharging, Bluetooth, Radio, Zap, Cpu];

  return (
    <section className="rounded-3xl glass p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{lang === "de" ? "X-Ray Modus" : "X-Ray Mode"}</p>
          <h2 className="mt-2 text-3xl">{lang === "de" ? "Innenleben sichtbar." : "See inside."}</h2>
        </div>
        <button type="button" onClick={() => setXray(!xray)} className="rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition hover:opacity-90">
          {xray ? (lang === "de" ? "Normal" : "Normal") : "X-Ray"}
        </button>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        {lang === "de" ? "Klarer als die Explosionsansicht: Die Flasche bleibt erkennbar, während die Technik sichtbar wird." : "Clearer than an exploded view: the bottle stays recognizable while the internal technology becomes visible."}
      </p>

      <div className="relative mt-8 grid gap-6 md:grid-cols-[.9fr_1.1fr]">
        <div className="relative mx-auto h-[500px] w-full max-w-[250px]">
          <div className="absolute left-1/2 top-0 h-[430px] w-[170px] -translate-x-1/2 rounded-[70px_70px_44px_44px] border border-aqua-deep/30 bg-gradient-to-r from-white/80 via-sky/50 to-white/70 shadow-[var(--shadow-float)] transition duration-700" style={{ opacity: xray ? 0.45 : 1 }} />
          <img src="/images/satis-bottle-reference.png" alt="Satis Aqua X-Ray" className="absolute left-1/2 top-0 h-[440px] w-auto -translate-x-1/2 object-contain drop-shadow-xl transition duration-700" style={{ opacity: xray ? 0.28 : 1 }} />

          <div className="absolute left-1/2 top-[58px] h-[250px] w-5 -translate-x-1/2 rounded-full bg-gradient-to-b from-white to-aqua/50 shadow-lg transition duration-700" style={{ opacity: xray ? 1 : 0, transform: xray ? "translateX(-50%) scale(1)" : "translateX(-50%) scale(.8)" }} />
          <div className="absolute left-1/2 top-[202px] flex h-9 w-28 -translate-x-1/2 items-center justify-around rounded-full bg-foreground/85 px-3 shadow-[0_0_24px_oklch(0.78_0.13_195/.5)] transition duration-700" style={{ opacity: xray ? 1 : 0 }}>
            <span className="h-2.5 w-2.5 rounded-full bg-aqua shadow-[0_0_12px_var(--aqua)]" /><span className="h-2.5 w-2.5 rounded-full bg-aqua shadow-[0_0_12px_var(--aqua)]" /><span className="h-2.5 w-2.5 rounded-full bg-aqua shadow-[0_0_12px_var(--aqua)]" />
          </div>
          <div className="absolute left-1/2 top-[260px] grid h-14 w-20 -translate-x-1/2 place-items-center rounded-2xl bg-foreground text-aqua shadow-xl transition duration-700" style={{ opacity: xray ? 1 : 0 }}>BT</div>
          <div className="absolute left-1/2 top-[334px] h-24 w-16 -translate-x-1/2 overflow-hidden rounded-2xl border-2 border-aqua bg-background shadow-xl transition duration-700" style={{ opacity: xray ? 1 : 0 }}>
            <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-[var(--gradient-aqua)]" />
          </div>
          <div className="absolute left-1/2 top-[434px] h-9 w-36 -translate-x-1/2 rounded-[50%] border-4 border-aqua bg-transparent shadow-[0_0_25px_var(--aqua)] transition duration-700" style={{ opacity: xray ? 1 : 0 }} />
          <div className="absolute left-1/2 top-[388px] h-12 w-32 -translate-x-1/2 rounded-[50%] border-t-4 border-dotted border-aqua transition duration-700" style={{ opacity: xray ? 1 : .8 }} />
        </div>

        <div className="space-y-3">
          {parts.map(([title, desc], i) => {
            const Icon = icons[i];
            return <div key={title} className="flex gap-3 rounded-2xl bg-background/70 p-3 transition hover:-translate-y-0.5 hover:bg-white/80"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--gradient-aqua)] text-white"><Icon className="h-4 w-4" /></span><div><div className="text-sm font-semibold">{title}</div><p className="text-xs text-muted-foreground">{desc}</p></div></div>;
          })}
        </div>
      </div>
    </section>
  );
}

function Notice({ text }: { text: string }) {
  return <div className="mt-5 flex items-start gap-3 rounded-2xl border border-dashed border-border bg-background/60 p-4 text-xs text-muted-foreground"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-aqua-deep" /><span>{text}</span></div>;
}

function Field({ label, className = "", ...props }: { label: string; className?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return <label className={`text-sm ${className}`}><span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</span><input {...props} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-aqua-deep" /></label>;
}
function Row({ label, value }: { label: string; value: string }) {
  return <div className="mt-3 flex items-center justify-between text-sm"><span className="text-muted-foreground">{label}</span><span className="font-medium">{value}</span></div>;
}
function PaymentDemoModal({ state, onClose, verifying, doneTitle, doneBody, ok }: { state: PayState; onClose: () => void; verifying: string; doneTitle: string; doneBody: string; ok: string }) {
  if (state === "idle") return null;
  return <div className="fixed inset-0 z-[100] grid place-items-center bg-foreground/40 p-4 backdrop-blur-md" onClick={state === "done" ? onClose : undefined}><div className="w-full max-w-md rounded-3xl glass p-8 text-center shadow-[var(--shadow-float)]" onClick={(e) => e.stopPropagation()}>{state === "verifying" ? <><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--gradient-aqua)] text-white shadow-[var(--shadow-float)]"><Lock className="h-7 w-7 animate-pulse" /></div><h2 className="mt-5 text-xl font-semibold tracking-tight">{verifying}</h2><div className="mx-auto mt-5 h-2 max-w-[220px] overflow-hidden rounded-full bg-secondary"><div className="h-full w-2/3 animate-pulse rounded-full bg-[var(--gradient-aqua)]" /></div></> : <><CheckCircle2 className="mx-auto h-14 w-14 text-aqua-deep" /><h2 className="mt-5 text-xl font-semibold tracking-tight">{doneTitle}</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{doneBody}</p><button onClick={onClose} className="mt-6 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background transition hover:opacity-90">{ok}</button></>}</div></div>;
}

const enOrder = { payPaypal: "Pay with PayPal", payGoogle: "Pay with Google Pay", payApple: "Pay with Apple Pay", productSub: "Frost Blue · 650 ml · inductive charger included", secureDemo: "Secure demo checkout", demoSafe: "Demo-safe checkout", globalNotice: "No real payment is processed. Nothing is saved, sold, or sent to servers.", subtitle: "A cleaner checkout flow: address first, then payment, then a fake bank verification screen.", addressIntro: "Enter the delivery details first. Payment options appear after this step.", paymentIntro: "Choose a demo payment method or type any card number to preview card detection.", continuePayment: "Continue to payment", cardholder: "CARDHOLDER", demoCard: "DEMO CARD", steps: ["Address", "Payment", "Review"] };
const deOrder = { payPaypal: "Mit PayPal zahlen", payGoogle: "Mit Google Pay zahlen", payApple: "Mit Apple Pay zahlen", productSub: "Frostblau · 650 ml · induktive Ladestation inklusive", secureDemo: "Sicherer Demo-Checkout", demoSafe: "Demo-sicherer Checkout", globalNotice: "Es wird keine echte Zahlung verarbeitet. Nichts wird gespeichert, verkauft oder an Server gesendet.", subtitle: "Ein klarerer Checkout: erst Adresse, dann Zahlung, danach eine simulierte Bankbestätigung.", addressIntro: "Gib zuerst die Lieferdaten ein. Danach erscheinen die Zahlungsoptionen.", paymentIntro: "Wähle eine Demo-Zahlungsart oder tippe eine beliebige Kartennummer ein, um die Kartenerkennung zu sehen.", continuePayment: "Weiter zur Zahlung", cardholder: "KARTENINHABER", demoCard: "DEMO-KARTE", steps: ["Adresse", "Zahlung", "Prüfung"] };
