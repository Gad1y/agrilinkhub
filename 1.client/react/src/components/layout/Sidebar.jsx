import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Bell,
  LayoutDashboard,
  LogOut,
  MessageSquareText,
  Package,
  PlusCircle,
  ReceiptText,
  Settings,
  Store,
  TrendingUp,
  UserRound,
  Warehouse,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { clearFarmerProfile } from "../../utils/farmerStore";

const sidebarItems = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "My Profile", to: "/profile", icon: UserRound },
  { label: "My Products", to: "/my-products", icon: Package },
  { label: "Add Product", to: "/add-product", icon: PlusCircle },
  { label: "Marketplace", to: "/marketplace", icon: Store },
  { label: "Orders / Transactions", to: "/orders", icon: ReceiptText },
  { label: "Messages", to: "/messages", icon: MessageSquareText },
  { label: "Market Prices", to: "/market-prices", icon: TrendingUp },
  { label: "Storage", to: "/storage", icon: Warehouse },
  { label: "Notifications", to: "/notifications", icon: Bell },
  { label: "Settings", to: "/settings", icon: Settings },
  { label: "Logout", icon: LogOut },
];

function Sidebar({ isOpen = false, isCollapsed = false, onClose, onToggleCollapse }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearFarmerProfile();
    onClose?.();
    navigate("/");
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-slate-950/60 transition-opacity duration-200 lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white shadow-xl backdrop-blur-xl transition-all duration-300 lg:sticky lg:top-0 lg:h-[calc(100vh-2rem)] lg:translate-x-0 lg:shadow-sm ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${isCollapsed ? "lg:w-[76px]" : ""}`}
      >
        <div className={`flex items-center border-b border-slate-200 px-4 py-4 lg:py-5 ${isCollapsed ? "justify-center" : "justify-between"}`}>
          <Link to="/" className="flex items-center gap-3" onClick={onClose}>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-sm font-black text-white shadow-lg shadow-emerald-600/20">
              A
            </div>
            <div className={isCollapsed ? "hidden" : ""}>
              <div className="text-base font-black text-slate-900">AgriLink</div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.22em] text-emerald-700">Dashboard</div>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 lg:hidden"
            aria-label="Close sidebar"
          >
            ×
          </button>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="hidden h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 lg:inline-flex"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>
        </div>

        <nav className="space-y-1 p-3">
          {sidebarItems.map(({ label, to, icon: Icon }) =>
            label === "Logout" ? (
              <button
                key={label}
                type="button"
                onClick={handleLogout}
                className={`flex w-full items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 text-left text-sm font-medium text-red-600 transition-colors duration-200 hover:border-red-200 hover:bg-red-50 ${isCollapsed ? "justify-center" : ""}`}
                title={isCollapsed ? label : undefined}
              >
                <Icon size={18} />
                <span className={isCollapsed ? "hidden" : ""}>{label}</span>
              </button>
            ) : (
              <NavLink
                key={label}
                to={to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                      : "border-transparent text-slate-600 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                  } ${isCollapsed ? "justify-center" : ""}`
                }
                title={isCollapsed ? label : undefined}
              >
                <Icon size={18} />
                <span className={isCollapsed ? "hidden" : ""}>{label}</span>
              </NavLink>
            )
          )}
        </nav>

        <div className={`mx-3 mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-3 ${isCollapsed ? "hidden" : ""}`}>
          <Link to="/" className="flex items-center gap-3" onClick={onClose}>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-slate-900 to-slate-700 text-sm font-bold text-white">
              F
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">Farmer User</div>
              <div className="text-[11px] text-slate-500">Premium member</div>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
