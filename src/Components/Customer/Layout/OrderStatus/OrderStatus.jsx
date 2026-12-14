import { useEffect, useState } from "react";
import OrderService from "../../../../Services/OrderService";
import { Link, useNavigate } from "react-router-dom";
import { RingLoader } from "react-spinners"
import AuthService from "../../../../Services/AuthService";
import { toast } from "react-toastify";

export default function OrderStatus() {
    const nav = useNavigate()
    const email = AuthService.getEmail()

    useEffect(() => {
        if (!email) {
            nav("/login")
            toast.error("Kindly Login First")
        }
    }, [])

    const [loading, setLoading] = useState(false)
    const [Orders, setOrders] = useState([])

    async function getOrders() {
        try {
            setLoading(true);
            const uid = AuthService.getUid()
            let res = await OrderService.IsExist(uid);
            const sorted = [...res].sort(
                (a, b) => (b.Date || b.createdAt || 0) - (a.Date || a.createdAt || 0)
            );
            setOrders(sorted)
        } catch (error) {
            console.log("error", error);
            toast.error("Failed to load orders");
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { getOrders() }, []);

    const steps = ["Pending", "Preparing", "Completed"];

    function normalizeStatus(status) {
        if (!status) return "Pending";
        const s = status.toLowerCase();
        if (s === "prepairing" || s === "preparing") return "Preparing";
        if (s === "completed") return "Completed";
        if (s === "cancelled") return "Cancelled";
        return "Pending";
    }

    return (
        <>
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">My Orders &amp; Status</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <Link to="/">Home</Link>
                    </li>
                    <li className="breadcrumb-item active text-white">Orders</li>
                </ol>
            </div>

            <div className="container py-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="mb-0">Order History</h3>
                    <button className="btn btn-outline-primary btn-sm" onClick={getOrders} disabled={loading}>
                        Refresh Status
                    </button>
                </div>

                {loading ? (
                    <div className="d-flex justify-content-center align-items-center py-5">
                        <RingLoader color="#eead15" loading={loading} size={50} />
                    </div>
                ) : Orders.length === 0 ? (
                    <div className="text-center py-5 card border-0 shadow-sm">
                        <h5 className="text-muted">You haven&apos;t placed any orders yet.</h5>
                        <Link to="/category" className="btn btn-primary mt-3">
                            Browse Menu
                        </Link>
                    </div>
                ) : (
                    <div className="row g-4">
                        {Orders.map((item) => {
                            const status = normalizeStatus(item.status);
                            const currentStepIdx = steps.indexOf(status);

                            return (
                                <div key={item.id} className="col-12">
                                    <div className="card border-0 shadow-sm p-4">
                                        <div className="d-flex flex-wrap justify-content-between align-items-center border-bottom pb-3 mb-3">
                                            <div>
                                                <h5 className="mb-1 text-primary">Token #{item.token}</h5>
                                                <small className="text-muted">
                                                    Placed on {item.Date || item.createdAt ? new Date(item.Date || item.createdAt).toLocaleString() : "-"}
                                                </small>
                                            </div>
                                            <div className="text-end">
                                                <span className={`badge ${status === "Cancelled" ? "bg-danger" : status === "Completed" ? "bg-success" : "bg-warning text-dark"} fs-6`}>
                                                    {status}
                                                </span>
                                                <div className="small text-muted mt-1">
                                                    Payment: {item.paymentStatus || "Paid"} ({item.razorpayPaymentId || "N/A"})
                                                </div>
                                            </div>
                                        </div>

                                        {status === "Cancelled" ? (
                                            <div className="alert alert-danger py-2 mb-3">
                                                This order has been cancelled.
                                            </div>
                                        ) : (
                                            <div className="mb-4">
                                                <div className="d-flex justify-content-between align-items-center position-relative">
                                                    {steps.map((step, idx) => {
                                                        const active = idx <= currentStepIdx;
                                                        return (
                                                            <div key={step} className="text-center flex-fill">
                                                                <div
                                                                    className={`rounded-circle d-inline-flex align-items-center justify-content-center mb-1 ${active ? "bg-success text-white" : "bg-light text-muted border"}`}
                                                                    style={{ width: "32px", height: "32px", fontWeight: "bold" }}
                                                                >
                                                                    {idx + 1}
                                                                </div>
                                                                <div className={`small ${active ? "fw-bold text-success" : "text-muted"}`}>
                                                                    {step}
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                                {status === "Completed" && (
                                                    <div className="alert alert-success py-2 mt-3 mb-0">
                                                        Your order is ready for pickup at the canteen!
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {Array.isArray(item.items) && item.items.length > 0 && (
                                            <div className="table-responsive mb-3">
                                                <table className="table table-sm align-middle mb-0">
                                                    <thead>
                                                        <tr>
                                                            <th>Item</th>
                                                            <th>Qty</th>
                                                            <th>Price</th>
                                                            <th>Subtotal</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {item.items.map((ordItem, idx) => (
                                                            <tr key={ordItem.menuId || idx}>
                                                                <td>{ordItem.name}</td>
                                                                <td>{ordItem.quantity}</td>
                                                                <td>₹{ordItem.price}</td>
                                                                <td>₹{(Number(ordItem.price || 0) * Number(ordItem.quantity || 1)).toFixed(2)}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}

                                        <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                                            <span className="text-muted small">Order ID: {item.id}</span>
                                            <h5 className="mb-0">Total: ₹{Number(item.totalAmount || 0).toFixed(2)}</h5>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    )
}