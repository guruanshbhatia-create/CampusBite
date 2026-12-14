import { useState, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import MenuService from "../../../../Services/MenuService"
import CategoryService from "../../../../services/CategoryService"
import CartServices from "../../../../Services/CartServices"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import {RingLoader,PacmanLoader} from "react-spinners"
import AuthService from "../../../../Services/AuthService"
export default function Menu() {
      const nav=useNavigate()
    const [loading , setloading] = useState(false)
    const [Menu, setMenu] = useState([])
      
    const  id = useParams()
    console.log("idew",id.vendorId);
    const CateId = id.vendorId
    console.log("idjb",CateId);
    
     const getMenu = async () => {
        try{
            setloading(true)
            let res = await MenuService.all(CateId)
            setMenu(res.filter((item) => item.status !== false))
        }catch(error){
            console.log(error);
            toast.error("Failed to load menu items");
        } finally {
            setloading(false)
        }
    }

    useEffect(() => { getMenu() }, [CateId])

    const uid = AuthService.getUid()

    const AddToCart = async (item) => {
        if (!uid) {
            toast.error("Kindly login first")
            nav("/login")
            return
        }
        if (item.status === false) {
            toast.error("This item is currently unavailable")
            return
        }

        let isExist = await CartServices.IsExist(uid, item.id)
        let CartId = isExist[0]?.id

        if (CartId) {
            let data = {
                quantity: (isExist[0]?.quantity || 1) + 1
            }

            let res = await CartServices.update(data, CartId)

            if (res) {
                toast.success("Product added to the cart")
            } else {
                toast.error("Error while adding in the cart")
            }
        } else {
            let data = {
                menuId: item.id,
                userId: uid,
                quantity: 1
            }

            let res = await CartServices.add(data)

            if (res) {
                toast.success("Product added to the cart")
            } else {
                toast.error("Error while adding in the cart")
            }
        }
    }

    return (

        <>


            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Menu</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <a href="#">Home</a>
                    </li>
                    <li className="breadcrumb-item">
                        <a href="#">Pages</a>
                    </li>
                    <li className="breadcrumb-item active text-white">Menu</li>
                </ol>
            </div>

            <div className="container mt-5">
                <div className="d-flex justify-content-between">

                    <h1 className="text-center">Menu List</h1>

                </div>
            </div>
            <div className="container " >
              
                               {loading ?(
                            <div
                            className="d-flex justify-content-center align-items-center"
                            >
        <RingLoader className="d-flex justify-content-center"
          color="#eead15"
          loading={loading}
          size={50}
          aria-label="Loading Spinner"
          data-testid="loader"
        />  
          </div>

                           ): ( 
                              <div className="container ">
                           <div className="row d-flex justify-content-around">

                    {Menu.length === 0 ? (
                        <div className="text-center py-5">
                            <h4 className="text-muted">No menu items available in this category.</h4>
                            <Link to="/category" className="btn btn-primary mt-3">
                                Browse Categories
                            </Link>
                        </div>
                    ) : Menu.map((item) => (
                            <div key={item.id} className="card my-4 " style={{width:"18rem"}}>
                                <img src={item.image} className="card-img-top img-fluid" alt={item.name} style={{height:"250px", width:"100%", objectFit:"cover"}} />
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{item.name}</h5>
                                    <p className="card-text flex-grow-1">
                                        {item.description}
                                    </p>
                                     <p className="card-text fw-bold text-primary">
                                        ₹{item.Price}
                                    </p>
                                    <button onClick={() => AddToCart(item)} className="btn btn-primary">
                                        Add To Cart
                                    </button>
                                </div>
                            </div>
                    ))}
                </div>

            
            </div>
            )
            }
            </div>

        </>
    )
}