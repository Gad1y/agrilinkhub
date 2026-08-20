import { Link } from "react-router-dom";
import { Globe, Heart, MessageCircle, Send } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Platform",
      links: [
        { name: "Marketplace", path: "/marketplace" },
        { name: "Dashboard", path: "/dashboard" },
        { name: "Services", path: "/services" },
        { name: "Contact", path: "/contact" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", path: "/about" },
        { name: "Mission", path: "/about" },
        { name: "Impact", path: "/about" },
        { name: "Team", path: "/about" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Farmers", path: "/marketplace" },
        { name: "Buyers", path: "/marketplace" },
        { name: "Support", path: "/contact" },
        { name: "News", path: "/" },
      ],
    },
  ];

  const socialLinks = [
    { Icon: Globe, label: "Facebook", href: "#" },
    { Icon: MessageCircle, label: "Twitter", href: "#" },
    { Icon: Send, label: "LinkedIn", href: "#" },
  ];

  return (
    <footer className="bg-black text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 text-lg font-bold text-white">
                A
              </div>
              <div>
                <div className="text-xl font-black tracking-tight text-white">AgriLink</div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-300">Hub</div>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Connecting farmers, buyers, and agricultural services through trusted, transparent market access.
            </p>

            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-all duration-200 hover:border-black hover:bg-black hover:text-white hover:shadow-lg hover:shadow-black/20"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-300">{section.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-slate-400">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="transition-colors duration-200 hover:text-emerald-300">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-300">Contact</h3>
            <div className="mt-5 space-y-3 text-sm text-slate-400">
              <p>info@agrilinkhub.rw</p>
              <p>+250 788 000 000</p>
              <p>Nyanza, Rwanda</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} AgriLink Hub. All rights reserved.</p>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-300">
            <Heart size={14} className="text-emerald-400" />
            Built for farmers and communities
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
