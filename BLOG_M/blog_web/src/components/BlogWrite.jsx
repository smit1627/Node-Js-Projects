import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast';


const BlogWrite = () => {
    const activeuser = JSON.parse(localStorage.getItem("userid"))
    const {
        register,
        handleSubmit,
        reset
    } = useForm()
    const Navigate = useNavigate()

    const onSubmit = async (data) => {
        try {
            const response = await axios.post("http://127.0.0.1:3000/blogCreate", data)
            console.log(response.data);
            // console.log(data);
            localStorage.setItem("blogId",JSON.stringify(response.data.blog._id))

            reset()
            toast.success("Upload SuccessFully")
            Navigate("/Home")

        } catch (error) {

        }
    }


    return (
        <div className='container-fluid'>
            <Toaster
                position="top-center"
                reverseOrder={false}
            />
            <div className="container ">
                <div className="row mt-1 bg-light text-light py-2  rounde rounded-pill">
                    <Link className="col-lg-6 fw-bold  fs-4 ps-3 " to={"/home"}>
                        <img
                            src={"https://png.pngtree.com/png-clipart/20231115/original/pngtree-red-blog-logo-title-graphic-photo-png-image_13561577.png"}
                            alt="Logo"
                            width="90"
                            height="45"
                            className="d-inline-block align-top"
                        />
                    </Link>
                    <div className="col-lg-6 text-end"><button className='btn btn-outline-success rounded-pill py-1 px-5'>Back</button></div>
                </div>
            </div>
            <div className="container">
                <div className="row">
                    <p className='fw-bold fs-3 text-center mt-3'>Create Blog</p>
                    <div className="col-lg-12">
                        <form action="" className='form-control p-3 shadow-sm' onSubmit={handleSubmit(onSubmit)}>
                            <div>
                                <input type="text" className='w-100 py-2 border-start ps-2 form-control' placeholder='Title...'
                                    {...register("title")}
                                    required
                                />
                            </div>
                            <div>
                                <textarea name="" id="" className='w-100 mt-3 ps-2 border-start border-end form-control border-none outline-none' rows={12} placeholder='About Blog ???'
                                    {...register("description")}
                                    required
                                ></textarea>
                                <input  value={activeuser} type="text"
                                    hidden
                                    {...register("user")}
                                />
                            </div>
                            <div>
                                <button className='w-100 btn  btn-outline-success rounded-pill mt-3'>Publish</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default BlogWrite