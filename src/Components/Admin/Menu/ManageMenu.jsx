import { Link } from "react-router-dom";
import MenuService from "../../../services/MenuService";
import CategoryService from "../../../services/CategoryService";
import { useEffect, useState } from "react";
import Swal from "sweetalert2"
import { RingLoader } from "react-spinners"
import { toast } from "react-toastify";

export default function ManageMenu() {
    let [loading, setLoading] = useState(false);
    const [Menu, setmenu] = useState([])
    const [categories, setCategories] = useState([])
    const [selectedCategory, setSelectedCategory] = useState("")

    const getMenu = async (catId = selectedCategory) => {
        try {
            setLoading(true);
            let res = await MenuService.all(catId || undefined);
            setmenu(res);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    const getCategories = async () => {
        try {
            let res = await CategoryService.all();
            setCategories(res);
        } catch (error) {
            console.log(error);
        }
    }

    async function toggleStatus(item) {
        try {
            await MenuService.update({ status: !item.status }, item.id);
            toast.success(`Item marked as ${!item.status ? "Available" : "Unavailable"}`);
            await getMenu();
        } catch (error) {
            console.log(error);
            toast.error("Failed to update availability");
        }
    }

    async function deleteMenu(id) {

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
                 await MenuService.deleteItem(id)
        getMenu()

                  Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
                });
            }  
    }


    useEffect(() => {
        getCategories()
        getMenu("")
    }, []); 

    return (
        <>
            {/* Single Page Header start */}
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Menu</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <a href="#">Home</a>
                    </li>

                    <li className="breadcrumb-item active text-white">    Menu
                    </li>
                </ol>
            </div>

            <div className="container mt-5">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <h1 className="text-center mb-0">Menu List</h1>
                    <div className="d-flex align-items-center gap-2">
                        <select
                            className="form-select"
                            value={selectedCategory}
                            onChange={(e) => {
                                const val = e.target.value;
                                setSelectedCategory(val);
                                getMenu(val);
                            }}
                        >
                            <option value="">All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                        <Link to='/admin/Menu/add'>
                            <button
                                className="btn border-secondary py-2 px-4 bg-white text-primary text-nowrap"
                                type="button"
                            >
                                Add Menu
                            </button>
                        </Link>
                    </div>
                </div>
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
        
                    
                              ) :( <div className="container-fluid py-5">
                    <div className="container py-5">
                        <div className="table-responsive">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th scope="col">Sr. No</th>
                                        <th scope="col">Name</th>
                                        <th scope="col">image</th>
                                        <th scope="col">Description</th>
                                        <th scope="col">Price</th>
                                        <th scope="col">Status</th>
                                        <th scope="col">CreatedAt</th>
                                        <th scope="col">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>

                                    {Menu.length === 0 ? (
                                        <tr>
                                            <td colSpan="8" className="text-center py-4 text-muted">
                                                No menu items found.
                                            </td>
                                        </tr>
                                    ) : Menu.map((item, index) => (

                                        <tr key={item.id}>
                                            <td >
                                                <p className="mb-0 mt-4">{index + 1}</p>
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">{item.name}</p>
                                            </td>

                                             <td>
                                                <img src={item.image} alt={item.name} style={{height:"100px",width:"100px", objectFit:"cover"}} ></img>
                                            </td>

                                            <td>
                                                <p className="mb-0 mt-4">{item.description}</p>
                                            </td>

                                            <td>
                                                <p className="mb-0 mt-4">₹{item.Price}</p>
                                            </td>
                                            <td>
                                                <button
                                                    type="button"
                                                    onClick={() => toggleStatus(item)}
                                                    className={`btn btn-sm mt-4 ${item.status ? "btn-success" : "btn-secondary"}`}
                                                >
                                                    {item.status ? "Available" : "Unavailable"}
                                                </button>
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "-"}
                                                </p>
                                            </td>
                                            <td>
                                                <Link to={`/admin/Edit/Menu/${item.id}`}>
                                                <button className="btn btn-md rounded-circle bg-light border mt-4">
                                                    <i className="bi bi-pencil text-danger" />
                                                </button>
                                                </Link>
                                                &nbsp;
                                                <button onClick={() => { deleteMenu(item.id) }} className="btn btn-md rounded-circle bg-light border mt-4">
                                                    <i className="bi bi-trash text-danger" />

                                                </button>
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