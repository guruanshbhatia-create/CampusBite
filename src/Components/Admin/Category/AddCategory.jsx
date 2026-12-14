import { useState } from "react"
import CategoryService from "../../../Services/CategoryService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios"
import ClaudinaryService from "../../../Services/ClaudinaryService"
export default function AddCategory() {
    const nav = useNavigate()
    const [categoryName, setCategoryName] = useState('');
    const [description, setDescription] = useState('');
    const [image, setimage] = useState('');
    const [submitting, setSubmitting] = useState(false);

    async function addCategory(e) {
        e.preventDefault()

        const trimmedName = categoryName.trim();
        if (!trimmedName) {
            toast.error("Category name is required");
            return;
        }
        if (!description.trim()) {
            toast.error("Category description is required");
            return;
        }

        try {
            setSubmitting(true);
            const duplicate = await CategoryService.existsByName(trimmedName);
            if (duplicate) {
                toast.error("A category with this name already exists");
                return;
            }

            let imageUrl = ""
            if (image){
                imageUrl = await ClaudinaryService.upload(image)
            }

            let payload = {
                name: trimmedName,
                description: description.trim(),
                image: imageUrl,
            }

            await CategoryService.add(payload)
            toast.success("Category Added")
            nav('/admin/categories')
        } catch (err) {
            toast.error("Error adding category")
            console.log("Error: ", err)
        } finally {
            setSubmitting(false);
        }
    }
    return (
        <>
            {/* Single Page Header start */}
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Add Category</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item">
                        <a href="#">Home</a>
                    </li>
                    <li className="breadcrumb-item">
                        <a href="#">Pages</a>
                    </li>
                    <li className="breadcrumb-item active text-white">Add Category</li>
                </ol>
            </div>
            {/* Single Page Header End */}
            <div className="d-flex justify-content-center mt-5">

                <div className="col-lg-7">
                    <form action="" onSubmit={addCategory} className="" >
                        <input
                            type="text"
                            className="w-100 form-control border-0 py-3 mb-4"
                            placeholder="Enter Category Name" onChange={(e) => { setCategoryName(e.target.value) }}
                        />
                        <input
                            type="text"
                            className="w-100 form-control border-0 py-3 mb-4"
                            placeholder="Enter Description" onChange={(e) => { setDescription(e.target.value) }}
                        />
                    
                        <input
                            type="file"
                            className="w-100 form-control border-0 py-3 mb-4"
                            placeholder="Enter Description" onChange={(e) => { setimage(e.target.files[0]) }}
                        />
                        <button
                            className="w-100 btn form-control border-secondary py-3 bg-white text-primary "
                            type="submit"
                            disabled={submitting}
                        >
                            {submitting ? "Submitting..." : "Submit"}
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}