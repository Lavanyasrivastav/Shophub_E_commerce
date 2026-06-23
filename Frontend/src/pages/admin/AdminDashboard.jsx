import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import {
  ShoppingBag, Users, Package, TrendingUp,
  Clock, CheckCircle, Truck, XCircle
} from "lucide-react";

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 flex items-center gap-4">
    <div className={`p-3 rounded-full ${color}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
    </div>
  </div>
);

const STATUS_COLORS = {
  pending:    "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped:    "bg-indigo-100 text-indigo-800",
  delivered:  "bg-green-100 text-green-800",
  cancelled:  "bg-red-100 text-red-800",
};

const AdminDashboard = () => {
  const [orders, setOrders]   = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/orders"),
      api.get("/products?limit=100"),
    ]).then(([ordersRes, productsRes]) => {
      setOrders(ordersRes.data);
      setProducts(productsRes.data.products);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const totalRevenue = orders
    .filter(o => o.isPaid)
    .reduce((sum, o) => sum + o.totalPrice, 0);

  const pendingOrders   = orders.filter(o => o.status === "pending").length;
  const deliveredOrders = orders.filter(o => o.status === "delivered").length;
  const lowStock        = products.filter(p => p.stock < 10).length;

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
        Admin Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard icon={TrendingUp} label="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} color="bg-green-500" />
        <StatCard icon={ShoppingBag} label="Total Orders" value={orders.length} color="bg-blue-500" />
        <StatCard icon={Package} label="Products" value={products.length} color="bg-purple-500" />
        <StatCard icon={Clock} label="Pending Orders" value={pendingOrders} color="bg-yellow-500" />
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { to: "/admin/products", label: "Manage Products", icon: Package, bg: "bg-purple-600" },
          { to: "/admin/orders",   label: "Manage Orders",   icon: ShoppingBag, bg: "bg-blue-600" },
          { to: "/admin/users",    label: "Manage Users",    icon: Users, bg: "bg-indigo-600" },
          { to: "/admin/products/new", label: "Add Product", icon: TrendingUp, bg: "bg-green-600" },
        ].map(({ to, label, icon: Icon, bg }) => (
          <Link key={to} to={to}
            className={`${bg} text-white rounded-xl p-4 flex flex-col items-center gap-2 hover:opacity-90 transition text-center`}>
            <Icon className="w-6 h-6" />
            <span className="text-sm font-semibold">{label}</span>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Recent Orders</h2>
            <Link to="/admin/orders" className="text-sm text-blue-600 hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {recentOrders.map(order => (
              <div key={order._id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                <div>
                  <p className="font-medium text-gray-800 dark:text-white text-sm">
                    #{order._id.slice(-6).toUpperCase()}
                  </p>
                  <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-800 dark:text-white text-sm">₹{order.totalPrice?.toLocaleString()}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
            {recentOrders.length === 0 && <p className="text-gray-500 text-sm">No orders yet</p>}
          </div>
        </div>

        {/* Low Stock Products */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Low Stock Alert</h2>
            <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">{lowStock} items</span>
          </div>
          <div className="space-y-3">
            {products.filter(p => p.stock < 10).slice(0, 5).map(p => (
              <div key={p._id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded" />
                  <p className="text-sm font-medium text-gray-800 dark:text-white truncate max-w-[160px]">{p.name}</p>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${p.stock === 0 ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"}`}>
                  {p.stock === 0 ? "Out of stock" : `${p.stock} left`}
                </span>
              </div>
            ))}
            {products.filter(p => p.stock < 10).length === 0 && (
              <p className="text-green-600 text-sm">All products well stocked ✓</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
