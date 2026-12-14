import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { RingLoader } from "react-spinners";
import UserService from "../../../Services/UserService";
import CategoryService from "../../../services/CategoryService";
import MenuService from "../../../Services/MenuService";
import OrderService from "../../../Services/OrderService";

export default function Dashboard() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalCategories: 0,
        totalMenuItems: 0,
        totalOrders: 0,
        pendingOrders: 0,
        preparingOrders: 0,
        completedOrders: 0,
        cancelledOrders: 0,
        totalRevenue: 0,
    });
    const [recentOrders, setRecentOrders] = useState([]);

    useEffect(() => {
        async function fetchDashboardData() {
            try {
                setLoading(true);
                const [users, categories, menuItems, orders] = await Promise.all([
                    UserService.All(),
                    CategoryService.all(),
                    MenuService.all(),
                    OrderService.all(),
                ]);

                let pending = 0;
                let preparing = 0;
                let completed = 0;
                let cancelled = 0;
                let revenue = 0;
                const seenPaymentIds = new Set();

                orders.forEach((order) => {
                    const st = (order.status || "").toLowerCase();
                    if (st === "pending") pending++;
                    else if (st === "preparing" || st === "prepairing") preparing++;
                    else if (st === "completed") completed++;
                    else if (st === "cancelled") cancelled++;

                    const isPaid =
                        order.paymentStatus === "Paid" ||
                        (order.razorpayPaymentId && st !== "cancelled");
                    if (
                        isPaid &&
                        order.razorpayPaymentId &&
                        !seenPaymentIds.has(order.razorpayPaymentId)
                    ) {
                        seenPaymentIds.add(order.razorpayPaymentId);
                        revenue += Number(order.totalAmount || 0);
                    }
                });

                const sortedOrders = [...orders].sort(
                    (a, b) => (b.Date || b.createdAt || 0) - (a.Date || a.createdAt || 0)
                );

                setStats({
                    totalUsers: users.length,
                    totalCategories: categories.length,
                    totalMenuItems: menuItems.length,
                    totalOrders: orders.length,
                    pendingOrders: pending,
                    preparingOrders: preparing,
                    completedOrders: completed,
                    cancelledOrders: cancelled,
                    totalRevenue: revenue,
                });
                setRecentOrders(sortedOrders.slice(0, 5));
            } catch (error) {
                console.log("Dashboard load error:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchDashboardData();
    }, []);

    return (
        <>
            {/* Single Page Header start */}
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Admin Dashboard</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <Link to="/admin">Home</Link>
                    </li>
                    <li className="breadcrumb-item active text-white">Dashboard</li>
                </ol>
            </div>
            {/* Single Page Header End */}

            <div className="container py-5">
                {loading ? (
                    <div className="d-flex justify-content-center align-items-center py-5">
                        <RingLoader color="#eead15" loading={loading} size={50} />
                    </div>
                ) : (
                    <>
                        <div className="row g-4 mb-5">
                            <div className="col-md-6 col-lg-3">
                                <div className="card border-0 shadow-sm p-4 text-center h-100">
                                    <h6 className="text-muted mb-2">Total Users</h6>
                                    <h2 className="text-primary mb-0">{stats.totalUsers}</h2>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-3">
                                <div className="card border-0 shadow-sm p-4 text-center h-100">
                                    <h6 className="text-muted mb-2">Categories</h6>
                                    <h2 className="text-primary mb-0">{stats.totalCategories}</h2>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-3">
                                <div className="card border-0 shadow-sm p-4 text-center h-100">
                                    <h6 className="text-muted mb-2">Menu Items</h6>
                                    <h2 className="text-primary mb-0">{stats.totalMenuItems}</h2>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-3">
                                <div className="card border-0 shadow-sm p-4 text-center h-100">
                                    <h6 className="text-muted mb-2">Total Revenue</h6>
                                    <h2 className="text-success mb-0">₹{stats.totalRevenue.toFixed(2)}</h2>
                                </div>
                            </div>
                        </div>

                        <div className="row g-4 mb-5">
                            <div className="col-6 col-md-3">
                                <div className="card border-0 shadow-sm p-3 text-center">
                                    <span className="text-muted small">Total Orders</span>
                                    <h4 className="mb-0 mt-1">{stats.totalOrders}</h4>
                                </div>
                            </div>
                            <div className="col-6 col-md-3">
                                <div className="card border-0 shadow-sm p-3 text-center">
                                    <span className="text-warning small fw-bold">Pending</span>
                                    <h4 className="mb-0 mt-1">{stats.pendingOrders}</h4>
                                </div>
                            </div>
                            <div className="col-6 col-md-3">
                                <div className="card border-0 shadow-sm p-3 text-center">
                                    <span className="text-info small fw-bold">Preparing</span>
                                    <h4 className="mb-0 mt-1">{stats.preparingOrders}</h4>
                                </div>
                            </div>
                            <div className="col-6 col-md-3">
                                <div className="card border-0 shadow-sm p-3 text-center">
                                    <span className="text-success small fw-bold">Completed</span>
                                    <h4 className="mb-0 mt-1">{stats.completedOrders}</h4>
                                </div>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm p-4">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h4 className="mb-0">Recent Orders</h4>
                                <Link to="/admin/ManageOrder" className="btn btn-sm btn-outline-primary">
                                    View All Orders
                                </Link>
                            </div>
                            <div className="table-responsive">
                                <table className="table align-middle mb-0">
                                    <thead>
                                        <tr>
                                            <th>Token</th>
                                            <th>Customer</th>
                                            <th>Items</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                            <th>Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentOrders.length === 0 ? (
                                            <tr>
                                                <td colSpan="6" className="text-center text-muted py-3">
                                                    No orders yet.
                                                </td>
                                            </tr>
                                        ) : (
                                            recentOrders.map((order) => (
                                                <tr key={order.id}>
                                                    <td>#{order.token}</td>
                                                    <td>{order.name}</td>
                                                    <td>
                                                        {Array.isArray(order.items) && order.items.length > 0
                                                            ? order.items.map((it) => `${it.name} x${it.quantity}`).join(", ")
                                                            : "-"}
                                                    </td>
                                                    <td>₹{Number(order.totalAmount || 0).toFixed(2)}</td>
                                                    <td>
                                                        <span className="badge bg-secondary">
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        {order.Date || order.createdAt
                                                            ? new Date(order.Date || order.createdAt).toLocaleString()
                                                            : "-"}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}