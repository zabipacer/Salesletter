import { useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import {
  FiPhone, FiCalendar, FiBell, FiStar, FiRefreshCw,
  FiBarChart2, FiX, FiCheck, FiArrowRight, FiZap,
  FiAlertCircle, FiTrendingUp, FiShield, FiClock
} from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut", delay } } }}
    >
      {children}
    </motion.div>
  );
}

function CountUp({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const pains = [
  "Your phone rings during a busy session — nobody answers — the patient books elsewhere. Gone forever.",
  "Patients confirm appointments and simply vanish. No-shows cost you thousands every month.",
  "Past patients disappear and you have no system to bring them back.",
  "Your Google rating is stuck under 4 stars, pushing searchers straight to competitors.",
  "You're too busy treating patients to build the system that brings you more of them.",
];

const wins = [
  "You run a clinic, med spa, dental practice, or physio centre with existing patients",
  "You're losing leads to unanswered calls and slow follow-up",
  "Your reputation deserves better than a 3.8-star Google rating",
  "You want to grow without spending more on ads or hiring extra staff",
  "You want a system that works while you focus entirely on your patients",
];

const services = [
  { icon: FiPhone, title: "Missed call text-back", desc: "Every missed call fires an instant SMS — capturing leads before they book elsewhere." },
  { icon: FiCalendar, title: "24/7 booking funnel", desc: "Patients book anytime. No receptionist. No friction. No lost appointments." },
  { icon: FiBell, title: "Automated reminders", desc: "SMS + email sequences cut no-shows by up to 40% — running completely on autopilot." },
  { icon: FiStar, title: "Review generation", desc: "Post-visit SMS campaigns build your Google rating while you sleep." },
  { icon: FiRefreshCw, title: "Patient reactivation", desc: "Win back dormant patients with targeted campaigns. Instant revenue from your existing list." },
  { icon: FiBarChart2, title: "Weekly reporting", desc: "Clear video reports every week so you always know exactly what's working." },
];

const steps = [
  { num: "01", title: "Free clinic audit", desc: "We analyse your booking flow, reviews, and follow-up process — and show you exactly where revenue is leaking. No charge." },
  { num: "02", title: "We build your system", desc: "Your entire patient acquisition engine is set up — funnels, automations, reminders, review requests — tailored to your clinic." },
  { num: "03", title: "We launch & manage", desc: "You focus on patients. We monitor, optimise, and report weekly so the system keeps improving every month." },
  { num: "04", title: "You scale", desc: "Fully-booked calendar. Steady patient flow. You decide whether to expand, hire, or simply work less." },
];

const mathRows = [
  { label: "Extra booked appointments/month (missed call recovery alone)", val: "+20 patients" },
  { label: "Average treatment value", val: "$400" },
  { label: "No-show reduction (40% fewer cancellations)", val: "+8 saved" },
  { label: "Reactivation campaign (5 returning patients)", val: "+$2,000" },
  { label: "Total additional monthly revenue (conservative)", val: "$13,200+", bold: true },
];

const packages = [
  {
    name: "Starter",
    price: "$600",
    period: "/month",
    desc: "Missed call text-back + 24/7 booking funnel. Start seeing results within 2 weeks.",
    featured: false,
  },
  {
    name: "Growth",
    price: "$1,500",
    period: "/month",
    desc: "Everything in Starter + automated reminders, review generation, and patient reactivation.",
    featured: true,
    badge: "Most popular",
  },
  {
    name: "Full System",
    price: "$2,800",
    period: "/month",
    desc: "Everything in Growth + full account management, ad integration, and weekly video reports.",
    featured: false,
  },
];

export default function ClinicSalesLetter() {
  const [hoveredPkg, setHoveredPkg] = useState(null);

  return (
    <div className="bg-zinc-950 text-white min-h-screen font-sans">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden px-6 pt-20 pb-24 max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
          <span className="inline-block bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-8">
            Attention: Clinic &amp; Med Spa Owners
          </span>

          <h1 className="text-4xl sm:text-6xl font-black leading-tight tracking-tight mb-8">
            We Make It{" "}
            <span className="text-emerald-400">Unreasonable</span>{" "}
            For Your Clinic NOT To Have A Fully-Booked Calendar
          </h1>

          <p className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            — and scale past <span className="text-white font-bold">$200k/month</span> while you focus on what you do best: <span className="text-white font-bold">treating patients.</span>
          </p>

          <motion.div
            className="inline-flex items-center gap-2 bg-zinc-800 border border-zinc-700 text-zinc-300 text-sm px-5 py-3 rounded-full"
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          >
            <FiShield className="text-emerald-400" />
            Guaranteed results — or you don't pay a dime
          </motion.div>
        </motion.div>

        {/* ambient glow */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-3xl -z-10" />
      </section>

      {/* ── STATS ── */}
      <section className="bg-zinc-900 border-y border-zinc-800 py-14 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-6 text-center">
          {[
            { num: 62, suffix: "%", label: "of clinic calls go unanswered during peak hours" },
            { num: 40, suffix: "%", label: "of no-shows prevented with automated reminders" },
            { num: 78, suffix: "%", label: "of patients choose based on online reviews" },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="text-5xl font-black text-emerald-400 mb-2">
                <CountUp end={s.num} suffix={s.suffix} />
              </div>
              <p className="text-zinc-500 text-sm leading-snug">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PAIN ── */}
      <section className="py-20 px-6 max-w-3xl mx-auto">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-black mb-4 leading-tight">
            The harsh truth about clinics that struggle to grow
          </h2>
          <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
            You didn't spend years training in your craft just to spend your nights chasing leads and watching potential patients book with a competitor down the road.
          </p>
        </Reveal>

        <motion.ul className="space-y-4" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}>
          {pains.map((p, i) => (
            <motion.li key={i} variants={fadeUp} className="flex items-start gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4">
              <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center">
                <FiX className="text-red-400 text-xs" />
              </span>
              <p className="text-zinc-300 text-base leading-relaxed">{p}</p>
            </motion.li>
          ))}
        </motion.ul>

        <Reveal delay={0.2}>
          <div className="mt-10 border-l-4 border-emerald-500 pl-5 py-2">
            <p className="text-zinc-300 text-lg leading-relaxed">
              The problem isn't your skill. It's that no system exists to automatically capture, follow up, and convert leads into booked patients — <span className="text-white font-semibold">24/7, without you lifting a finger.</span>
            </p>
          </div>
        </Reveal>
      </section>

      {/* ── SYSTEM ── */}
      <section className="bg-zinc-900 border-y border-zinc-800 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <span className="text-emerald-400 text-xs font-semibold tracking-widest uppercase">The solution</span>
            <h2 className="text-3xl sm:text-4xl font-black mt-3 mb-4">The Fully-Booked Clinic System</h2>
            <p className="text-zinc-400 text-lg mb-12 max-w-2xl leading-relaxed">
              A done-for-you patient acquisition engine — built for clinics — that runs 24/7 in the background.
            </p>
          </Reveal>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
          >
            {services.map((s, i) => (
              <motion.div key={i} variants={fadeUp}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-emerald-500/50 transition-colors duration-300 group">
                <s.icon className="text-emerald-400 text-2xl mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-bold text-white text-base mb-2">{s.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── STEPS ── */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <Reveal>
          <span className="text-emerald-400 text-xs font-semibold tracking-widest uppercase">How it works</span>
          <h2 className="text-3xl sm:text-4xl font-black mt-3 mb-12">From audit to fully-booked in 4 steps</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-full">
                <span className="text-5xl font-black text-zinc-800 leading-none">{s.num}</span>
                <h3 className="font-bold text-white text-lg mt-3 mb-2">{s.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── MATH ── */}
      <section className="bg-zinc-900 border-y border-zinc-800 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <span className="text-emerald-400 text-xs font-semibold tracking-widest uppercase">The numbers</span>
            <h2 className="text-3xl sm:text-4xl font-black mt-3 mb-4">What this looks like for your clinic</h2>
            <p className="text-zinc-400 text-lg mb-10">Let's be conservative. Average treatment value: $400.</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden">
              {mathRows.map((r, i) => (
                <div key={i} className={`flex justify-between items-center gap-4 px-6 py-4 ${i < mathRows.length - 1 ? "border-b border-zinc-800" : "bg-emerald-500/5 border-t-2 border-emerald-500"}`}>
                  <span className={`text-sm leading-relaxed ${r.bold ? "text-white font-bold text-base" : "text-zinc-400"}`}>{r.label}</span>
                  <span className={`font-bold whitespace-nowrap ${r.bold ? "text-emerald-400 text-xl" : "text-white"}`}>{r.val}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl px-6 py-5">
              <p className="text-emerald-300 text-base leading-relaxed">
                <span className="font-bold text-emerald-400">You pay $1,500/month.</span> The system generates $13,000+. That's an <span className="font-black text-white">8× return</span> — and that's being conservative.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FIT ── */}
      <section className="py-20 px-6 max-w-3xl mx-auto">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-black mb-10">This is for you if...</h2>
        </Reveal>
        <motion.ul className="space-y-4" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}>
          {wins.map((w, i) => (
            <motion.li key={i} variants={fadeUp} className="flex items-start gap-4">
              <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <FiCheck className="text-emerald-400 text-xs" />
              </span>
              <p className="text-zinc-300 text-base leading-relaxed">{w}</p>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* ── OPTIONS ── */}
      <section className="bg-zinc-900 border-y border-zinc-800 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-black mb-10 text-center">Two options in front of you right now</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-6">
            <Reveal delay={0}>
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-7 h-full">
                <div className="flex items-center gap-2 mb-4">
                  <FiClock className="text-zinc-500 text-xl" />
                  <span className="text-zinc-500 text-sm font-semibold uppercase tracking-widest">Option 1 — DIY</span>
                </div>
                <p className="text-zinc-400 text-base leading-relaxed">
                  Hire a developer, learn GoHighLevel, build funnels, write automations, test everything, figure out what works. <span className="text-zinc-200 font-semibold">12–18 months.</span> $20,000+ in trial and error. All while you still have a clinic to run.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="bg-emerald-500/5 border border-emerald-500/40 rounded-2xl p-7 h-full">
                <div className="flex items-center gap-2 mb-4">
                  <FiZap className="text-emerald-400 text-xl" />
                  <span className="text-emerald-400 text-sm font-semibold uppercase tracking-widest">Option 2 — We do it</span>
                </div>
                <p className="text-zinc-300 text-base leading-relaxed">
                  We build and manage everything. You focus on patients. Results start within <span className="text-white font-bold">30 days.</span> If we don't deliver, you don't pay. No risk. No 18-month wait. Just a fully-booked clinic.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <Reveal>
          <span className="text-emerald-400 text-xs font-semibold tracking-widest uppercase">Pricing</span>
          <h2 className="text-3xl sm:text-4xl font-black mt-3 mb-12">Choose your plan</h2>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <motion.div
                className={`relative rounded-2xl p-7 border h-full cursor-pointer transition-all duration-300 ${pkg.featured ? "bg-emerald-500/5 border-emerald-500" : "bg-zinc-900 border-zinc-800 hover:border-zinc-600"}`}
                whileHover={{ y: -4 }}
              >
                {pkg.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-zinc-950 text-xs font-black px-4 py-1 rounded-full whitespace-nowrap">
                    {pkg.badge}
                  </span>
                )}
                <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${pkg.featured ? "text-emerald-400" : "text-zinc-500"}`}>{pkg.name}</p>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-black text-white">{pkg.price}</span>
                  <span className="text-zinc-500 text-sm">{pkg.period}</span>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{pkg.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-8">
              Zero risk. Free audit.
            </span>
            <h2 className="text-4xl sm:text-5xl font-black mb-6 leading-tight">
              Ready to stop losing patients to missed calls?
            </h2>
            <p className="text-zinc-400 text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
              Book a free 20-minute clinic audit. We'll show you exactly where your revenue is leaking and what it would look like fixed — no commitment, no pressure.
            </p>

            <motion.button
              className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-lg px-10 py-5 rounded-2xl transition-colors duration-200"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Book your free audit call
              <FiArrowRight className="text-xl" />
            </motion.button>

            <p className="text-zinc-600 text-sm mt-6">No credit card. No commitment. Just clarity.</p>
          </div>
        </Reveal>
      </section>

      {/* ── PS ── */}
      <section className="border-t border-zinc-800 py-12 px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="flex items-start gap-4">
              <FiAlertCircle className="text-emerald-400 text-xl flex-shrink-0 mt-1" />
              <p className="text-zinc-500 text-base leading-relaxed">
                <span className="text-zinc-300 font-semibold">P.S.</span> — The biggest clinics in your city aren't growing because they're better than you. They're growing because they have a system. This is that system. The only question is whether you want it before your competitor gets it first.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}