import axios from 'axios'
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'

const EditUserModal = () => {
    const { register, handleSubmit, reset } = useForm()
    const activeUser = JSON.parse(localStorage.getItem("userid"))
    const showUserDetail = async () => {
        const userr = await axios.get(`http://127.0.0.1:3000/getParticularUser/${activeUser}`);

        reset({
            name: userr.data.name,
            lname: userr.data.lname,
            email: userr.data.email,
            password: userr.data.password
            // blog: userr.data.blog.length
        })
    }
    useEffect(() => {
        showUserDetail()
    }, [])
    const onsubmit = async (data) => {
        try {
            const response = await axios.put(`http://127.0.0.1:3000/updateUser/${activeUser}`, data)
            location.reload()

        } catch (error) {
            console.log(error);

        }


    }
    return (
        <>
            <div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="staticBackdropLabel">Update Here</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <form onSubmit={handleSubmit(onsubmit)}>
                                <div className="mb-3">
                                    <label htmlFor="firstName" className="form-label">First Name</label>
                                    <input type="text" className="form-control"
                                        {...register("name")}
                                        id="firstName" placeholder="Enter your first name" required />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="surname" className="form-label">Surname</label>
                                    <input type="text" className="form-control" id="surname"
                                        {...register("lname")}
                                        placeholder="Enter your surname" required />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label">Email address</label>
                                    <input type="email" className="form-control" id="email"
                                        {...register("email")}
                                        placeholder="Enter your email" required />
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="password" className="form-label">Password</label>
                                    <input type="password" className="form-control" id="password"
                                        {...register("password")}
                                        placeholder="Enter your password" required />
                                </div>

                                <div className="d-grid">
                                    <button type="submit" className="btn btn-success" data-bs-dismiss="modal">Update</button>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EditUserModal