import React from 'react'
import { useForm } from "react-hook-form"
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Registration = () => {



    const {
        register,
        handleSubmit,
        reset
    } = useForm()
    const navigate = useNavigate()

    const onsubmit = async (data) => {
        try {
            // console.log(data);
            const response = await axios.post("http://127.0.0.1:3000/userRegister", data)
            console.log(response.data);
            reset()
            navigate("/")
        } catch (error) {
            console.log(error);

        }

    }
    return (
        <div className=' bg-light'>

            <div className="container d-flex justify-content-center align-items-center min-vh-100">
                <div className="col-md-6 bg-white p-5 rounded shadow-lg">
                    <h2 className="mb-4 text-center text-primary">Register</h2>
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
                            <button type="submit" className="btn btn-primary">Register</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Registration