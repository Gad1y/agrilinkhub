import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

function MainLayout({ children, user = null }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const showSidebar = location.pathname.startsWith("/dashboard");

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header
        user={user}
        showSidebarToggle={showSidebar}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
      />

      {showSidebar ? (
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-4 px-3 py-4 sm:px-6 lg:gap-6 lg:px-8">
          <Sidebar
            isOpen={sidebarOpen}
            isCollapsed={sidebarCollapsed}
            onClose={() => setSidebarOpen(false)}
            onToggleCollapse={() => setSidebarCollapsed((collapsed) => !collapsed)}
          />
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      ) : (
        <main className="min-w-0 flex-1">{children}</main>
      )}

      <Footer />
    </div>
  );
}

export default MainLayout;
