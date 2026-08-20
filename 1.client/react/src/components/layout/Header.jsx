import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, Menu, UserCircle2, X } from "lucide-react";
import { clearFarmerProfile, getFarmerNotifications, subscribeToFarmerData } from "../../utils/farmerStore";
import { getFarmerNotifications as getApiFarmerNotifications } from "../../features/marketplace/services/marketplaceService";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Marketplace", to: "/marketplace" },
  { label: "Services", to: "/services" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function Header({ user = null, showSidebarToggle = false, onToggleSidebar }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(() => getFarmerNotifications().filter((item) => !item.read).length);
  const navigate = useNavigate();
  const isLoggedIn = Boolean(user);

  useEffect(() => {
    getApiFarmerNotifications()
      .then((items) => setNotificationCount(items.filter((item) => !item.is_read).length))
      .catch(() => {});
    return subscribeToFarmerData(() => setNotificationCount(getFarmerNotifications().filter((item) => !item.read).length));
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {showSidebarToggle && (
          <button
            type="button"
            onClick={onToggleSidebar}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 lg:hidden"
            aria-label="Toggle sidebar"
          >
            <Menu size={18} />
          </button>
        )}

        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-700 text-base font-black text-white shadow-lg shadow-emerald-500/20">
            A
          </div>
          <div className="leading-none">
            <div className="text-lg font-black tracking-tight text-slate-900">AgriLink</div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-700">Hub</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-black text-white"
                    : "text-slate-600 hover:bg-black hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isLoggedIn ? (
            <>
              <Link to="/dashboard" className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-black hover:bg-black hover:text-white" aria-label="Open dashboard notifications">
                <Bell size={18} />
                {notificationCount > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">{notificationCount}</span>}
              </Link>
              <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((open) => !open)}
                className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-2 py-1.5 pr-3"
                aria-expanded={profileMenuOpen}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-slate-900 to-slate-700 text-sm font-bold text-white">{user.name ? user.name.charAt(0).toUpperCase() : "U"}</div>
                <div className="leading-tight"><div className="text-sm font-semibold text-slate-900">{user.name || "User"}</div><div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{user.role || "Farmer"}</div></div>
                <ChevronDown size={16} className="text-slate-500" />
              </button>
              {profileMenuOpen && <div className="absolute right-0 top-14 z-50 w-44 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"><Link to="/profile" onClick={() => setProfileMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">My profile</Link><button type="button" onClick={() => { clearFarmerProfile(); setProfileMenuOpen(false); navigate("/"); }} className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-red-600 hover:bg-red-50">Logout</button></div>}
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-black hover:bg-black hover:text-white"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-transform hover:scale-[1.02] hover:bg-slate-900"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive ? "bg-black text-white" : "text-slate-700 hover:bg-black hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-4 border-t border-slate-200 pt-4">
              {isLoggedIn ? (
                <div className="rounded-xl bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                      {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{user.name || "User"}</div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{user.role || "Farmer"}</div>
                    </div>
                    <UserCircle2 size={18} className="ml-auto text-slate-500" />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2"><Link to="/profile" onClick={() => setMenuOpen(false)} className="rounded-lg bg-white px-3 py-2 text-center text-xs font-bold text-slate-700">Profile</Link><button type="button" onClick={() => { clearFarmerProfile(); setMenuOpen(false); navigate("/"); }} className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600">Logout</button></div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700">
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="rounded-xl bg-gradient-to-r from-emerald-500 to-green-700 px-4 py-3 text-center text-sm font-semibold text-white">
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
