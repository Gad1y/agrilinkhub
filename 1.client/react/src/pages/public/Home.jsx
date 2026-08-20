import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Leaf,
  MapPinned,
  PackageCheck,
  ShieldCheck,
  Sprout,
  Store,
  TrendingUp,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";
import Button from "../../components/common/Button";

const placeholderImage =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#dcfce7" />
          <stop offset="100%" stop-color="#bbf7d0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#g)"/>
      <circle cx="200" cy="200" r="130" fill="#86efac" opacity="0.35"/>
      <circle cx="980" cy="170" r="180" fill="#4ade80" opacity="0.25"/>
      <circle cx="1010" cy="700" r="210" fill="#16a34a" opacity="0.18"/>
      <path d="M0 710 C 280 620, 470 760, 700 700 S 1070 630, 1200 720 L1200 900 L0 900 Z" fill="#166534" opacity="0.18"/>
      <text x="50%" y="50%" font-size="72" font-family="Arial, sans-serif" text-anchor="middle" fill="#14532d" font-weight="700">AgriLink Hub</text>
    </svg>
  `);

function Home() {
  const impactPoints = [
    {
      icon: Users,
      title: "Connecting farmers and buyers",
      description: "We bring producers and commercial buyers together in one trusted agricultural ecosystem.",
    },
    {
      icon: PackageCheck,
      title: "Reducing post-harvest losses",
      description: "Better market timing, storage access, and logistics help minimize waste across the value chain.",
    },
    {
      icon: BarChart3,
      title: "Improving market information",
      description: "Farmers gain access to prices, demand signals, and insights that support better decisions.",
    },
    {
      icon: Sprout,
      title: "Empowering rural communities",
      description: "We strengthen livelihoods by linking agriculture, trade, and sustainable growth opportunities.",
    },
  ];

  const stats = [
    { value: "400+", label: "Farmers" },
    { value: "100+", label: "Products" },
    { value: "20+", label: "Buyers" },
    { value: "30%", label: "Target loss reduction" },
  ];

  const services = [
    { icon: Store, title: "Marketplace", text: "Discover quality products, connect directly, and trade with confidence." },
    { icon: Warehouse, title: "Storage", text: "Secure storage solutions designed to protect produce and reduce spoilage." },
    { icon: BarChart3, title: "Market Price Information", text: "Track pricing trends and market signals in real time for smarter decisions." },
    { icon: Truck, title: "Transportation", text: "Streamlined logistics support to move products efficiently and reliably." },
    { icon: PackageCheck, title: "Packaging", text: "Improve presentation and preservation with trusted packaging support." },
    { icon: Leaf, title: "Farmer Training", text: "Build capacity with practical knowledge, tools, and field best practices." },
  ];

  const marketplaceItems = [
    { name: "Fresh Tomatoes", farmer: "Gad farmer", location: "Nyanza", price: "RWF 1,200/kg", quantity: "120kg", image: placeholderImage },
    { name: "High-Quality Maize", farmer: "Green Valley Co.", location: "Musanze", price: "RWF 950/kg", quantity: "200kg", image: placeholderImage },
    { name: "Fresh Beans", farmer: "Lake Harvest", location: "Rubavu", price: "RWF 1,500/kg", quantity: "80kg", image: placeholderImage },
  ];

  const team = [
    { name: "Aline Mutesa", role: "Operations Lead", image: "" },
    { name: "Jean Bosco", role: "Market Strategist", image: placeholderImage },
    { name: "Grace Niyonsenga", role: "Farmer Relations", image: placeholderImage },
    { name: "Musa Kamanzi", role: "Partnership Manager", image: placeholderImage },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-800 opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-emerald-950/80" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-100">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                AgriLink Hub • Rwanda
              </div>

              <h1 className="text-4xl font-black leading-none tracking-tight text-white sm:text-5xl lg:text-7xl">
                Connecting Farmers to Markets.
                <span className="mt-3 block bg-gradient-to-r from-emerald-300 via-green-200 to-emerald-100 bg-clip-text text-transparent">
                  Growing Opportunities.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
                AgriLink Hub connects farmers with buyers, market information, storage and agricultural services.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link to="/marketplace">
                  <Button variant="secondary" size="lg" icon={ArrowRight} iconPosition="right" className="justify-center">
                    Explore Marketplace
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="ghost" size="lg" className="justify-center border border-white/20 bg-white/5 text-white hover:bg-white/10">
                    Join AgriLink Hub
                  </Button>
                </Link>
                <Link to="/profile">
                  <Button variant="ghost" size="lg" className="justify-center border border-emerald-300/30 bg-emerald-500/10 text-emerald-100 hover:bg-emerald-500/20">
                    My Profile
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-md">
                <div className="rounded-[22px] bg-slate-900/80 p-5 text-white">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <div className="text-sm text-slate-400">This week’s market</div>
                      <div className="mt-1 text-2xl font-bold text-white">RWF 1,250/kg</div>
                    </div>
                    <div className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                      +12.3%
                    </div>
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: "Maize", value: "RWF 950", delta: "+8%" },
                      { label: "Beans", value: "RWF 1,500", delta: "+6%" },
                      { label: "Tomatoes", value: "RWF 1,200", delta: "+11%" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                        <div>
                          <div className="text-sm text-slate-300">{item.label}</div>
                          <div className="text-base font-semibold text-white">{item.value}</div>
                        </div>
                        <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-300">
                          {item.delta}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {impactPoints.map(({ icon: Icon, title, description }) => (
            <div key={title} className="group rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow-sm">
                <Icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-emerald-300">Impact</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Built for resilient agricultural growth</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[24px] border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:bg-white/10">
                <div className="text-4xl font-black text-emerald-300 sm:text-5xl">{stat.value}</div>
                <div className="mt-3 text-sm uppercase tracking-[0.18em] text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-emerald-700">Services</p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Everything farmers and buyers need to move faster</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-white shadow-lg shadow-emerald-500/20">
                <Icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
                Learn more <ChevronRight size={16} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-emerald-50 via-white to-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Marketplace preview</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Fresh crops, trusted sellers, measurable value</h2>
            </div>
            <Link to="/marketplace" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800">
              View all products <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {marketplaceItems.map((product) => (
              <article key={product.name} className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image || placeholderImage}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = placeholderImage;
                    }}
                  />
                  <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-emerald-700 shadow-sm">
                    {product.price}
                  </div>
                </div>

                <div className="space-y-4 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold text-slate-900">{product.name}</h3>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">{product.quantity}</span>
                  </div>

                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                      <span>Farmer</span>
                      <span className="font-semibold text-slate-800">{product.farmer}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                      <span>Location</span>
                      <span className="font-semibold text-slate-800">{product.location}</span>
                    </div>
                  </div>

                  <Button variant="primary" size="md" fullWidth className="justify-center">
                    View Product
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">About us</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-5xl">
              Farmers produce. Buyers need products. AgriLink Hub connects them.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              We created a digital marketplace and support system to replace fragmented trade with transparency, trust, and faster access to agricultural opportunities across Rwanda.
            </p>
            <div className="mt-8 space-y-4">
              {[
                "Digital market access for farmers and buyers",
                "Practical support for storage, pricing, and logistics",
                "Data-driven decisions that improve productivity and profitability",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 text-emerald-600" size={20} />
                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-slate-900 p-8 text-white shadow-xl">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
                <TrendingUp size={22} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-slate-300">Why it matters</p>
                <h3 className="text-2xl font-bold">Market access transforms livelihoods</h3>
              </div>
            </div>

            <div className="space-y-5 text-slate-200">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm text-slate-400">Problem</div>
                <div className="mt-2 text-base leading-7">Many farmers face weak buyer networks, limited price visibility, and poor logistics coordination.</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm text-slate-400">Solution</div>
                <div className="mt-2 text-base leading-7">AgriLink Hub connects farmers to trusted buyers and provides tools, market information, and support services.</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm text-slate-400">Impact</div>
                <div className="mt-2 text-base leading-7">The result is better income, lower losses, and stronger community resilience.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300">Mission & vision</p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Purpose, sustainability and trust</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Mission", text: "To build trusted, efficient agricultural market access for farmers and buyers." },
              { icon: TrendingUp, title: "Vision", text: "To become Rwanda’s leading agri-tech platform for inclusive and sustainable growth." },
              { icon: Leaf, title: "Sustainability", text: "To promote productive, climate-aware, and environmentally responsible farming." },
              { icon: BarChart3, title: "Innovation", text: "To use digital tools and data to create smarter agricultural systems." },
              { icon: Users, title: "Trust", text: "To ensure transparent and dependable connections across the agricultural value chain." },
              { icon: MapPinned, title: "Community Impact", text: "To unlock opportunities that strengthen rural livelihoods and local economies." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-[24px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Leadership</p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">Meet the people behind the mission</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {team.map((person) => (
            <div key={person.name} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              {person.image ? (
                <img
                  src={person.image || placeholderImage}
                  alt={person.name}
                  className="h-72 w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = placeholderImage;
                  }}
                />
              ) : (
                <div className="flex h-72 w-full items-center justify-center bg-gradient-to-br from-emerald-100 via-white to-slate-200 text-4xl font-black text-emerald-700">
                  {person.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")}
                </div>
              )}
              <div className="p-5">
                <h3 className="text-xl font-bold text-slate-900">{person.name}</h3>
                <p className="mt-1 text-sm font-medium text-emerald-700">{person.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-emerald-600 to-green-700 py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-100">Partnership</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">Let’s build a stronger agricultural market together.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-emerald-50">
            Join AgriLink Hub as a farmer, buyer, partner or service provider and help create a more connected and resilient food ecosystem.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/register">
              <Button variant="secondary" size="lg" icon={ArrowRight} iconPosition="right">
                Join as Farmer
              </Button>
            </Link>
            <Link to="/marketplace">
              <Button variant="ghost" size="lg" className="border border-white/20 bg-white/5 text-white hover:bg-white/10">
                Join as Buyer
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
