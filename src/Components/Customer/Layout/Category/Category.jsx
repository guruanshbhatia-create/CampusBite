import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import {RingLoader, PacmanLoader } from "react-spinners"
import CategoryService from "../../../../services/CategoryService"
export default function Category() {

    const [loading ,setLoading] = useState(false)
    const [Category, setCategory] = useState([])

    const getCategory = async () => {
           try {
            setLoading(true);
        
                let res = await CategoryService.all();
                setCategory(res);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
    }

    useEffect(() => { getCategory() }, [])

    return (

        <>

            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Category</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <a href="#">Home</a>
                    </li>
                    <li className="breadcrumb-item">
                        <a href="#">Pages</a>
                    </li>
                    <li className="breadcrumb-item active text-white">Category</li>
                </ol>
            </div>

            <div className="container mt-5">
                <div className="d-flex justify-content-between">

                    <h1 className="text-center">Category List</h1>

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

                           ): (
            <div className="container ">
                <div className="row   justify-content-around">
                    {Category.map((Category) => (
                        <div className="card my-4" style={{ width: "18rem" }}>
                            <img src={Category.image} style={{ height: "250px", objectFit: "" }} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">{Category.name}</h5>
                                <p className="card-text">
                                    {Category.description}
                                </p>
                                <Link to={"/menu/"+Category.id} className="btn btn-danger">
                                   
                                        View Category
                                  
                                </Link>
                            </div>
                        </div>
                    ))
                    }
                </div>
            
            </div>)
}
        </>
    )
}