import { ArrowRight, Briefcase, Eye, Heart, Leaf, Target, TrendingUp, Users, Users2 } from "lucide-react";
import Button from "../../components/common/Button";

const heroBackground = "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#0f172a" />
          <stop offset="100%" stop-color="#052e16" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#g)"/>
      <circle cx="320" cy="180" r="200" fill="#4ade80" opacity="0.18"/>
      <circle cx="1260" cy="140" r="220" fill="#86efac" opacity="0.14"/>
      <circle cx="1320" cy="760" r="240" fill="#16a34a" opacity="0.14"/>
      <path d="M0 640 C 260 520, 430 720, 690 640 S 1180 550, 1600 720 L1600 900 L0 900 Z" fill="#14532d" opacity="0.22"/>
    </svg>
  `);

function AboutUs() {
  const values = [
    { icon: Heart, title: "Trust", desc: "Building trust between farmers and buyers with transparent relationships." },
    { icon: Leaf, title: "Sustainability", desc: "Promoting climate-aware and environmentally responsible farming practices." },
    { icon: TrendingUp, title: "Innovation", desc: "Using digital tools and data to unlock agricultural efficiency and growth." },
    { icon: Users, title: "Community", desc: "Strengthening local economies and rural networks through collective opportunity." },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 opacity-35" style={{ backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.35), rgba(15, 23, 42, 0.35)), url('${heroBackground}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950/85" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200">
            Our story
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            Built to connect agriculture with opportunity.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
            AgriLink Hub helps farmers and buyers work more efficiently, transparently, and profitably in a rapidly changing agricultural economy.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Target size={30} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Mission</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              We connect farmers with reliable buyers and market opportunities, simplifying access to agricultural value chains and building cleaner, smarter trading relationships.
            </p>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-slate-900 p-8 text-white shadow-sm sm:p-10">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
              <Eye size={30} />
            </div>
            <h2 className="text-3xl font-bold">Vision</h2>
            <p className="mt-5 text-lg leading-8 text-slate-200">
              To become Rwanda’s leading agricultural technology platform that empowers farmers, traders, and buyers through transparency, digital access, and sustainable growth.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Our values</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">What guides our work</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-[26px] border border-slate-200 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-black hover:text-white">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-white shadow-lg shadow-emerald-500/20">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-white transition-colors">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 group-hover:text-slate-300 transition-colors">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300">Impact</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A stronger agricultural ecosystem</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              { number: "5000+", label: "Active farmers", icon: Users2 },
              { number: "2000+", label: "Successful transactions", icon: Briefcase },
              { number: "₨1.2B", label: "Trading volume", icon: TrendingUp },
            ].map(({ number, label, icon: Icon }) => (
              <div key={label} className="rounded-[26px] border border-white/10 bg-white/5 p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
                  <Icon size={22} />
                </div>
                <div className="text-4xl font-black text-emerald-300">{number}</div>
                <div className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-300">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[32px] bg-black p-8 text-white shadow-xl sm:p-12 border border-slate-700 transition-all duration-300 hover:shadow-2xl">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.26em] text-emerald-300">Why it matters</p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">A better market starts with trust.</h2>
            </div>
            <div className="space-y-4 text-slate-200">
              <p className="text-lg leading-8">Farmers produce. Buyers need products. AgriLink Hub connects them with better transparency, better access and better outcomes.</p>
              <Button variant="secondary" size="lg" icon={ArrowRight} iconPosition="right" className="justify-center">
                Get started
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutUs;