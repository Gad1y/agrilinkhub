import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getFarmerNotifications as getLocalFarmerNotifications, getFarmerProducts, markFarmerNotificationsRead as markLocalFarmerNotificationsRead, subscribeToFarmerData } from "../../utils/farmerStore";
import { getFarmerNotifications as getApiFarmerNotifications, markFarmerNotificationsRead as markApiFarmerNotificationsRead } from "../../features/marketplace/services/marketplaceService";

function Dashboard() {
  const [products, setProducts] = useState(getFarmerProducts);
  const [notifications, setNotifications] = useState(getLocalFarmerNotifications);
  const activeProducts = products.filter((product) => product.status === "active").length;

  useEffect(() => subscribeToFarmerData(() => {
    setProducts(getFarmerProducts());
    setNotifications(getLocalFarmerNotifications());
  }), []);

  useEffect(() => {
    getApiFarmerNotifications()
      .then((data) => setNotifications(data.map((item) => ({ ...item, id: item.id, date: item.created_at, read: Boolean(item.is_read) }))))
      .catch(() => setNotifications(getLocalFarmerNotifications()));
  }, []);

  const unreadNotifications = notifications.filter((notification) => !notification.read);

  const totalSales = notifications.reduce((sum, notification) => {
    if (notification.type !== "booking" && !/booked/i.test(notification.message || "")) return sum;

    const match = String(notification.message || "").match(/(\d+(?:\.\d+)?)\s*kg of\s+(.+?)\s+has been booked/i);
    if (!match) return sum;

    const quantity = Number(match[1] || 0);
    const productName = match[2]?.trim();
    const product = products.find((item) => item.name?.toLowerCase() === productName?.toLowerCase());
    const unitPrice = Number(product?.price || 0);
    return sum + quantity * unitPrice;
  }, 0);

  const recentActivity = [
    ...products.map((product) => ({
      product: product.name,
      status: product.status === "active" ? "Active" : "Inactive",
      date: product.date || new Date().toISOString(),
      action: "View",
      amount: 0,
    })),
    ...notifications
      .filter((notification) => notification.type === "booking" || /booked/i.test(notification.message || ""))
      .map((notification) => {
        const match = String(notification.message || "").match(/(\d+(?:\.\d+)?)\s*kg of\s+(.+?)\s+has been booked/i);
        const productName = match?.[2]?.trim() || "Product";
        const quantity = Number(match?.[1] || 0);
        const product = products.find((item) => item.name?.toLowerCase() === productName.toLowerCase());
        const amount = quantity * Number(product?.price || 0);

        return {
          product: productName,
          status: "Sold",
          date: notification.date || new Date().toISOString(),
          action: "View",
          amount,
        };
      }),
  ]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const stats = [
    {
      icon: "📦",
      label: "Active Listings",
      value: activeProducts,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-100",
    },
  ];

  return (
    <main className="min-h-full bg-slate-50">
      {/* Header */}
      <section className="rounded-2xl bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 px-5 py-8 text-white shadow-sm sm:px-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Welcome back, Farmer!</h1>
          <p className="text-emerald-50">Here's your dashboard overview</p>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-200 hover:border-emerald-300 hover:shadow-md">
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.bgColor} text-xl`}>
                {stat.icon}
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {stat.label}
                </h3>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {stat.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-2">
        <h2 className="mb-4 text-xl font-bold text-slate-900">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: "➕", title: "New Listing", description: "Create a new product listing", to: "/add-product" },
            { icon: "📦", title: "My Products", description: "View and manage your listings", to: "/my-products" },
            { icon: "⚙️", title: "My Profile", description: "Manage your farmer details", to: "/profile" },
          ].map((action) => (
            <Link
              key={action.title}
              to={action.to}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-colors duration-200 hover:border-emerald-300 hover:bg-emerald-50"
            >
              <div className="text-2xl">{action.icon}</div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">{action.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{action.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-6">
        <div className="flex items-center justify-between gap-4"><h2 className="text-xl font-bold text-slate-900">Notifications</h2>{unreadNotifications.length > 0 && <button type="button" onClick={async () => { await markApiFarmerNotificationsRead().catch(() => {}); markLocalFarmerNotificationsRead(); setNotifications(getLocalFarmerNotifications()); }} className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">Mark all as read</button>}</div>
        <div className="mt-4 space-y-3">
          {notifications.length === 0 ? <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500">No notifications yet.</div> : notifications.slice(0, 5).map((notification) => <div key={notification.id} className={`rounded-2xl border p-4 ${notification.read ? "border-slate-200 bg-white" : "border-emerald-200 bg-emerald-50"}`}><div className="flex items-start justify-between gap-4"><p className="text-sm font-semibold text-slate-800">{notification.message}</p><span className="shrink-0 text-xs text-slate-500">{new Date(notification.date).toLocaleDateString()}</span></div></div>)}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="py-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-slate-900">Recent Activity</h2>
          <div className="rounded-full bg-emerald-100 px-3 py-1.5 text-sm font-semibold text-emerald-800">
            Total Sales: RWF {totalSales.toLocaleString()}
          </div>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px]">
            <thead className="border-b border-slate-200 bg-emerald-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-emerald-950">Product</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-emerald-950">Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-emerald-950">Date</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-emerald-950">Sales</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-emerald-950">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((row, idx) => (
                <tr key={`${row.product}-${row.date}-${idx}`} className="border-b border-slate-100 transition-colors hover:bg-emerald-50/50">
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">{row.product}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      row.status === "Sold"
                        ? "bg-green-100 text-green-700"
                        : row.status === "Active"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{new Date(row.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-800">{row.amount > 0 ? `RWF ${row.amount.toLocaleString()}` : "-"}</td>
                  <td className="px-6 py-4">
                    <button className="rounded-lg border border-transparent px-3 py-2 text-sm font-semibold text-emerald-700 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800">
                      {row.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;