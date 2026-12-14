import CartServices from "../../../../Services/CartServices"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
import MenuService from "../../../../Services/MenuService"
import { toast } from "react-toastify"
import Swal from "sweetalert2"
import Menu from "../Menu/Menu"
import AuthService from "../../../../Services/AuthService"
import OrderService from "../../../../Services/OrderService"
import {RingLoader,PacmanLoader} from "react-spinners"

export default function Cart() {
    const nav = useNavigate()

    const email = AuthService.getEmail()
    const userType = AuthService.getUserType()
    useEffect(() =>{
      if(!email || userType != 4){
        nav("/login")
        toast.error("Kindly login First")
    }
    },[])
   

      const uid = AuthService.getUid() 
    const [loading,setloading] = useState(false)
    const [Cart, setCart] = useState([])
    const [Price, setPrice] = useState([])
    const getCart = async () => {
        try{
            setloading(true);
        let res = await CartServices.all(uid)
        setCart(res)
        }catch(error){
            console.log("err",error);
        } finally {
            setloading(false)
        } 
    }

    useEffect(() => { getCart() }, []);


    const [Menu, setMenu] = useState([])


    const getMenu = async () => {
        let res = await MenuService.all()
        setMenu(res)
        console.log("menu res", res);

    }

    useEffect(() => { getMenu() }, []);

    const random = Math.floor(Math.random()*1000)

    // console.log("random number",random);

    async function handlePay() {
        if (!Cart || Cart.length === 0) {
            toast.error("Your cart is empty");
            return;
        }

        const orderItems = [];
        let calculatedTotal = 0;

        for (const cartItem of Cart) {
            const menuItem = Menu.find((m) => m.id === cartItem.menuId);
            if (!menuItem || menuItem.status === false) {
                toast.error(`${menuItem?.name || "An item"} is currently unavailable. Please remove it from your cart.`);
                return;
            }
            const qty = Math.max(1, Number(cartItem.quantity || 1));
            const price = Number(menuItem.Price || 0);
            calculatedTotal += price * qty;
            orderItems.push({
                menuId: menuItem.id,
                name: menuItem.name,
                image: menuItem.image || "",
                price: price,
                quantity: qty,
            });
        }

        if (calculatedTotal <= 0) {
            toast.error("Invalid cart total");
            return;
        }

        var options = {
            "key": "rzp_test_TFNf5WwIDFZYMz",
            "amount": String(Math.round(calculatedTotal * 100)),
            "currency": "INR",
            "name": "Campus Bite",
            "description": "Campus Bite Order Payment",
            "image": "https://o7services.com/wp-content/uploads/2023/11/O7-LOGO-PNG-4-2.png",
            "handler": async function (response) {
                if (response && response.razorpay_payment_id) {
                    try {
                        const payload = {
                            name: AuthService.getName(),
                            email: AuthService.getEmail(),
                            token: random,
                            paymentId: response.razorpay_payment_id,
                            items: orderItems,
                            totalAmount: calculatedTotal,
                            paymentStatus: "Paid",
                            createdAt: Date.now(),
                            userId: AuthService.getUid()
                        };
                        await OrderService.add(payload);
                        await Promise.all(Cart.map((c) => CartServices.deleteItem(c.id)));
                        toast.success("Payment Success! Order placed.");
                        nav("/OrderStatus");
                    } catch (err) {
                        console.log("Order save error:", err);
                        toast.error("Payment received, but failed to save order. Please contact support.");
                    }
                } else {
                    toast.error("Payment verification failed");
                }
            },
            "prefill": {
                "name": AuthService.getName() || "",
                "email": AuthService.getEmail() || "",
            },
            "notes": {
                "address": "Campus Bite Canteen"
            },
            "theme": {
                "color": "#3399cc"
            }
        };
        var rzp1 = new Razorpay(options);
        rzp1.on('payment.failed', function (response) {
            alert(response.error.code);
            alert(response.error.description);
            alert(response.error.source);
            alert(response.error.step);
            alert(response.error.reason);
            alert(response.error.metadata.order_id);
            alert(response.error.metadata.payment_id);
            console.log(response);
        });
        rzp1.open();
    }
    async function deleteCart(id) {
        console.log(id)
        const result =
            await Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
            })
        if (result.isConfirmed) {
            console.log("Confirmed")
            await CartServices.deleteItem(id)
            getCart()
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            });
        }
    }
    return (
        <>
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">cart</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <a href="#">Home</a>
                    </li>

                    <li className="breadcrumb-item active text-white">    cart
                    </li>
                </ol>
            </div>
                             {loading ?(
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
                           ): (
            <div className="container-fluid py-5">
                <div className="container py-5">
                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>

                                    <th scope="col">Sr. No</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">Quantity</th>
                                    <th scope="col">image</th>
                                    <th scope="col">Price</th>
                                    <th scope="col">Actions</th>

                                </tr>
                            </thead>
                            <tbody>


                                {Cart.map((Cart, index) => (

                                    < tr  >
                                        <td >
                                            <p className="mb-0 mt-4">{index + 1}</p>
                                        </td>
                                        <td>
                                            <p className="mb-0 mt-4">
                                                {Menu.find((item) => item.id == Cart.menuId)?.name || "id not matched"}
                                            </p>
                                        </td>
                                        <td>
                                            <p className="mb-0 mt-4">{Cart.quantity}</p>
                                        </td>

                                        <td>

                                            <img src={Menu.find((item) => item.id == Cart.menuId)?.image || "id not matched"} style={{ height: "100px" }} alt="" />
                                        </td>
                                        <td>
                                            <p className="mb-0 mt-4"> {Menu.find((item) => item.id == Cart.menuId)?.Price * Cart.quantity || "id not matched"}

                                            </p>
                                        </td>
                                        <td>
                                            <button onClick={() => {
                                                console.log("hello");

                                                deleteCart(Cart.id)
                                                console.log(Menu.CateId);

                                            }} className="btn btn-md rounded-circle bg-light border mt-4">
                                                <i className="bi bi-trash text-danger" />

                                            </button>
                                        </td>

                                    </tr>

                                ))
                                }

                                {/* {Cart.map((Cart, index) => ( */}
                                <tr >
                                    <td>
                                        <strong>
                                            Total Price
                                        </strong>
                                    </td>

                                    <td colSpan={4}>
                                        {
                                            Cart.reduce((total, cartItem) => {
                                                const menuItem = Menu.find(item => item.id === cartItem.menuId);
                                                return total + (Number(menuItem?.Price || 0) * cartItem.quantity);
                                            }, 0)

                                        }

                                    </td>
                                </tr>

                            </tbody>
                        </table>
                    </div>
                    <div className="d-flex justify-content-center">
                        <button
                            className="w-25 btn form-control border-secondary py-4  text-primary hover text-center"
                            type="button" onClick={handlePay}
                        >
                            Pay Now
                        </button>

                    </div>
                </div>
            </div>
                           )}
        </>
    )
}