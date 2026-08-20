import { ArrowRight, BarChart3, BookOpen, Check, MessageSquare, ShoppingCart, Truck, Warehouse } from "lucide-react";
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

function Services() {
  const services = [
    {
      icon: ShoppingCart,
      title: "Marketplace",
      description: "Buy and sell agricultural products in a transparent, efficient digital marketplace designed for trust and speed.",
      features: ["Direct connections", "Competitive prices", "Secure transactions"],
    },
    {
      icon: Warehouse,
      title: "Storage",
      description: "Improve post-harvest handling and reduce losses with safe, reliable storage support.",
      features: ["Cold storage support", "Inventory management", "Loss reduction"],
    },
    {
      icon: BarChart3,
      title: "Market Price Information",
      description: "Access pricing insights and live market intelligence to make better production and sales decisions.",
      features: ["Price tracking", "Demand forecasting", "Market reports"],
    },
    {
      icon: Truck,
      title: "Transportation",
      description: "Coordinate logistics and movement of produce efficiently from farm to market and buyer destination.",
      features: ["Delivery coordination", "Route planning", "Timely fulfillment"],
    },
    {
      icon: MessageSquare,
      title: "Buyer & Farmer Communication",
      description: "Facilitate smooth conversations between producers and buyers to negotiate confidently and quickly.",
      features: ["Direct messaging", "Negotiation support", "Professional collaboration"],
    },
    {
      icon: BookOpen,
      title: "Farmer Training",
      description: "Equip farmers with practical learning resources, product knowledge, and sustainable business growth strategies.",
      features: ["Best practices", "Training modules", "Operational guidance"],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 opacity-35" style={{ backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.35), rgba(15, 23, 42, 0.35)), url('${heroBackground}')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950/85" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-200">
            End-to-end support
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">Professional services for a stronger agricultural market.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
            AgriLink Hub provides the infrastructure, tools, and support farmers and buyers need to trade smarter and scale sustainably.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map(({ icon: Icon, title, description, features }, index) => (
            <div
              key={title}
              className="group rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-white shadow-lg shadow-emerald-500/20">
                <Icon size={24} />
              </div>

              <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>

              <ul className="mt-6 space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <Check size={12} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <Button variant="ghost" size="sm" icon={ArrowRight} iconPosition="right" className="w-full justify-center border border-slate-200 bg-slate-50 hover:bg-black hover:text-white">
                  Learn more
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-emerald-600 to-green-700 py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold sm:text-5xl">Ready to grow smarter with AgriLink Hub?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-emerald-50">
            Join the platform that helps agricultural businesses access better markets, stronger support, and real growth opportunities.
          </p>
          <div className="mt-8 flex justify-center">
            <Button variant="secondary" size="lg" icon={ArrowRight} iconPosition="right">
              Get started now
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;