import React from 'react'
import { useForm } from "react-hook-form"
import { data, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast, { Toaster } from 'react-hot-toast';


const Login = () => {
    const Navigate = useNavigate()
    const {
        register,
        handleSubmit,
        reset
    } = useForm()
    const onsubmit = async (data) => {
        try {
            // console.log(data);
            const result = await axios.post("http://127.0.0.1:3000/login", data)
            // console.log(result.data);
            if (result.data.message) {
                toast.success("Log In SuccessFully")
                reset()
                setTimeout(() => {
                    Navigate("/Home")
                },900)
                
                localStorage.setItem("userid", JSON.stringify(result.data.userid));

            }
        } catch (error) {
            console.log(error);
            toast.success("Invalid Password")

        }


    }

    return (
        <div className='bg-light'>
            <Toaster
                position="top-center"
                reverseOrder={false}
            />
            <div className="container d-flex justify-content-center align-items-center min-vh-100">
                <div className="col-md-5 bg-white p-5 rounded shadow-lg">
                    <h2 className="mb-4 text-center text-success">Login</h2>
                    <form onSubmit={handleSubmit(onsubmit)}>
                        <div className="mb-3">
                            <label htmlFor="loginEmail" className="form-label">Email address</label>
                            <input type="email" class="form-control" id="loginEmail" placeholder="Enter your email" required
                                {...register("email")}
                            />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="loginPassword" className="form-label">Password</label>
                            <input type="password" className="form-control" id="loginPassword" placeholder="Enter your password" required
                                {...register("password")}
                            />
                        </div>

                        <div className="d-grid">
                            <button type="submit" className="btn btn-success mb-2">Login</button>
                        </div>
                    </form>
                    <Link to={"/register"} className='text-primary text-decoration-none '>Create an Account </Link>
                </div>
            </div>

        </div>
    )
}

export default Login