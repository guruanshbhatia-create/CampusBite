import { Link } from "react-router-dom"
import { useEffect, useState } from "react";
import OrderService from "../../../../Services/OrderService"
import { RingLoader } from "react-spinners";
import { toast } from "react-toastify";

export default function ManageOrder() {
    const [loading, setLoading] = useState(false)
    const [Orders, setOrders] = useState([])
    const [statusFilter, setStatusFilter] = useState("All")
    const [searchTerm, setSearchTerm] = useState("")

    async function getOrders() {
        try {
            setLoading(true)
            let res = await OrderService.all();
            const sorted = [...res].sort(
                (a, b) => (b.Date || b.createdAt || 0) - (a.Date || a.createdAt || 0)
            );
            setOrders(sorted)
        } catch (error) {
            console.log("err", error);
            toast.error("Failed to load orders");
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        getOrders()
    }, []);

    async function handleStatus(e, id, data) {
        const status = e.target.value
        console.log("status", status)
        console.log("data", data)
        try {
            await OrderService.update({ status }, id)
            toast.success(`Order status updated to ${status}`)
            await getOrders()
        } catch (error) {
            console.log("err", error);
            toast.error("Failed to update order status")
        }
    }

    const filteredOrders = Orders.filter((order) => {
        const currentStatus = (order.status || "").toLowerCase() === "prepairing" ? "preparing" : (order.status || "").toLowerCase();
        const matchesStatus = statusFilter === "All" || currentStatus === statusFilter.toLowerCase();
        const q = searchTerm.trim().toLowerCase();
        const matchesSearch =
            !q ||
            (order.name || "").toLowerCase().includes(q) ||
            (order.email || "").toLowerCase().includes(q) ||
            String(order.token || "").toLowerCase().includes(q) ||
            (order.razorpayPaymentId || "").toLowerCase().includes(q);
        return matchesStatus && matchesSearch;
    });



    return (
        <>
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Manage Order</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <Link to="">Home</Link>
                    </li>

                    <li className="breadcrumb-item active text-white">Orders</li>
                </ol>
            </div>
            <div className="container mt-5">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <div className="d-flex flex-wrap gap-2">
                        {["All", "Pending", "Preparing", "Completed", "Cancelled"].map((st) => (
                            <button
                                key={st}
                                type="button"
                                onClick={() => setStatusFilter(st)}
                                className={`btn btn-sm ${statusFilter === st ? "btn-primary" : "btn-outline-secondary"}`}
                            >
                                {st}
                            </button>
                        ))}
                    </div>
                    <input
                        type="text"
                        className="form-control"
                        style={{ maxWidth: "280px" }}
                        placeholder="Search name, email, token..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {loading ? (
                <div
                    className="d-flex justify-content-center align-items-center"
                >
                    <RingLoader className="d-flex justify-content-center"
                        color="#eead15"
                        loading={loading}
                        //   cssOverride={override}
                        size={50}
                        aria-label="Loading Spinner"
                        data-testid="loader"
                    />
                </div>

            ) : (
                <div className="container-fluid py-5">
                    <div className="container py-5">
                        <div className="table-responsive">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th scope="col">Sr. No</th>
                                        <th scope="col">Name</th>
                                        <th scope="col">Email</th>
                                        <th scope="col">Item Name</th>
                                        <th scope="col">Price</th>
                                        <th scope="col">token Number</th>
                                        <th scope="col">Order Date</th>
                                        <th scope="col">Status</th>
                                    </tr>
                                </thead>
                                <tbody>

                                    {filteredOrders.length === 0 ? (
                                        <tr>
                                            <td colSpan="8" className="text-center py-4 text-muted">
                                                No orders found.
                                            </td>
                                        </tr>
                                    ) : filteredOrders.map((order, index) => (

                                        <tr key={order.id}>
                                            <td >
                                                <p className="mb-0 mt-4">{index + 1}</p>
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">{order.name}</p>
                                            </td>

                                            <td>
                                                <p className="mb-0 mt-4">{order.email}</p>
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">
                                                    {Array.isArray(order.items) && order.items.length > 0
                                                        ? order.items.map((it) => `${it.name} x${it.quantity}`).join(", ")
                                                        : "-"}
                                                </p>
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">₹{Number(order.totalAmount || 0).toFixed(2)}</p>
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">{order.token}</p>
                                            </td>

                                            <td>
                                                <p className="mb-0 mt-4">{new Date(order.Date).toLocaleString()} </p>
                                            </td>

                                            <td>
                                                <select value={order.status} className="w-100 form-control border-0 py-3 mb-4" onChange={(e) => handleStatus(e, order.id, order)}>
                                                    {/* <option selected disabled value="">Choose one</option> */}
                                                    <option value="Prepairing">Prepairing</option>
                                                    <option value="Cancelled">Cancelled</option>
                                                    <option value="Completed">Completed</option>

                                                </select>
                                            </td>
                                        </tr>
                                    ))
                                    }

                                </tbody>
                            </table>
                        </div>

                    </div>
                </div>)}
        </>
    )
}   