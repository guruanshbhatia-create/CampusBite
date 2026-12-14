import { Link } from "react-router-dom";
import UserService from "../../../services/UserService";
import { useEffect, useState } from "react";
import Swal from "sweetalert2"
import { db } from "../../../Firebase/FirebaseConfig";
import { RingLoader,PacmanLoader } from "react-spinners";
import { getDocs,setDoc,doc,updateDoc,deleteDoc } from "firebase/firestore";
import AuthService from "../../../services/AuthService";

export default function ManageUsers() {
    const Auth = AuthService.getEmail()
    const [loading, setloading] = useState(false)
    const [User, setUser] = useState([])

  const getUser = async () => {
     try{
        setloading(true)
        let res = await UserService.All()
        setUser(res)
     }catch(error){
        console.log("err", error);
     }finally {
        setloading(false)
     }
    }

    async function deleteUser(id) {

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
                 await UserService.deleteItem(id)
        getUser()

                  Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
                });
            }  
    }


    useEffect(() => {
        getUser()
    }, []); 

    
<h1>hello</h1>
console.log("hellllo");



    return (
        <>
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">User

                </h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <a href="#">Home</a>
                    </li>

                    <li className="breadcrumb-item active text-white">    User

                    </li>
                </ol>
            </div>

            <div className="container mt-5">
                <div className="d-flex justify-content-between">
                    <h1 className="text-center">User
                         List</h1>
                  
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

                ):( 

                <div className="container-fluid py-5">
                    <div className="container py-5">
                        <div className="table-responsive">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th scope="col">Sr. No</th>
                                        <th scope="col">Name</th>
                                        <th scope="col">Image</th>
                                          <th scope="col">email</th>
                                            <th scope="col">phone</th>
                                         <th scope="col">usertype</th>
                                        <th scope="col">Status</th>
                                        <th scope="col">CreatedAt</th>
                                        <th scope="col">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>

                                    {User.map((users, index) => (

                                        < tr  >
                                            <td >
                                                <p className="mb-0 mt-4">{index + 1}</p>
                                                
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">{users.name}</p>
                                            </td>

                                            <td>
                                                <img className="img-fluid rounded-circle"    src={users.image}     style={{height:"100px", width:"100px"}}></img>
                                            </td>


                                             <td>
                                                <p className="mb-0 mt-4">{users.email}</p>
                                            </td>

                                             <td>
                                                <p className="mb-0 mt-4">{users.contact}</p>
                                            </td>

                                             <td>
                                                <p className="mb-0 mt-4">{users.userType}</p>
                                            </td>

                                            <td>
                                                <p className="mb-0 mt-4">{users.status ? "Active" : "Inactive"}</p>
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">{new Date(users.createdAt).toLocaleString()}


                                                </p>
                                            </td>
                                            <td>
                                              
                                                <button onClick={() => { deleteUser(users.id) }} className="btn btn-md rounded-circle bg-light border mt-4">
                                                    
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