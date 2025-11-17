import axios from 'axios'
import React, { useState, useEffect } from 'react'
import EditUserModal from '../Modal/EditUserModal'
import { useForm } from 'react-hook-form'

const UserSec = () => {

    const [user, setuser] = useState({})
    const [blogs, setblogs] = useState([])
    const { register, handleSubmit, reset } = useForm()



    const activeUser = JSON.parse(localStorage.getItem("userid"))
    // show name email and profile in profile section 
    const showUserDetail = async () => {
        try {
            const userr = await axios.get(`http://127.0.0.1:3000/getParticularUser/${activeUser}`);
            setuser({
                name: userr.data.name,
                lname: userr.data.lname,
                email: userr.data.email,
                blog: userr.data.blog.length
            })
        } catch (error) {
            console.log(error);
        }
    }
    //    useerss s blog which they create 
    const usersBlog = async () => {
        try {
            const res = await axios.get("http://127.0.0.1:3000/getBlogs");
            const filteredBlogs = res.data.filter(blog => blog.user._id === activeUser)
            setblogs(filteredBlogs)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        showUserDetail()
        usersBlog()
    }, [])


    // blog delete section 

    const deleteBlog = async (id) => {
        try {
            const res = await axios.delete(`http://127.0.0.1:3000/deleteBlog/${id}`)
            usersBlog()
            showUserDetail()

        } catch (error) {
            console.log(error);
        }
    }

    //   blog update section

    const updateBlog = async (id) => {

        try {
            const res = await axios.get(`http://127.0.0.1:3000/getSingleBlog/${id}`)
            const blog = res.data.blog
            localStorage.setItem("UpdateBlogId", JSON.stringify(blog._id))
            reset({
                title: blog.title,
                description: blog.description
            })

        } catch (error) {

        }
    }

    // on update button 
   const updateBlogId = JSON.parse(localStorage.getItem("UpdateBlogId"))
    const onUpdate = async (data) => {
        try {
            const res = await axios.put(`http://127.0.0.1:3000/updateBlog/${updateBlogId}`, data)
          location.reload()

        } catch (error) {
            console.log(error);

        }
    }
    return (
        <>
            <div className="container-fluid">
                {/* blog update modal section  */}
                <div class="modal fade" id="staticBlog" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="staticBackdropLabel">Update Here</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                <div className="col-lg-12">
                                    <form action="" className='form-control p-3 shadow-sm' >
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
                                        </div>
                                        <div>
                                            <button className='w-100 btn  btn-outline-success rounded-pill mt-3' type='submit' onClick={handleSubmit(onUpdate)}>Update</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                            <div class="modal-footer">
                            </div>
                        </div>
                    </div>
                </div>
                {/* blog update modal section end  */}


                <nav className="position-sticky top-0 z-index-1 bg-white" style={{ zIndex: 10 }}>
                    <div className="nav nav-tabs" id="nav-tab" role="tablist">
                        <button className="nav-link active" id="nav-home-tab" data-bs-toggle="tab" data-bs-target="#nav-home" type="button" role="tab" aria-controls="nav-home" aria-selected="true">Profile</button>
                        <button className="nav-link" id="nav-profile-tab" data-bs-toggle="tab" data-bs-target="#nav-profile" type="button" role="tab" aria-controls="nav-profile" aria-selected="false">My Blogs</button>
                    </div>
                </nav>
            </div>

            <div className="container-fluid tab-content" id="nav-tabContent">
                {/* Profile Section */}
                <div className="container tab-pane fade show active" id="nav-home" role="tabpanel" aria-labelledby="nav-home-tab">
                    <div className="row mt-3 justify-content-center">
                        <div className="col-lg-5 border p-4 position-relative">
                            <button className='btn position-absolute mt-3' data-bs-toggle="modal" data-bs-target="#staticBackdrop" style={{ top: "0%", right: "2%" }}>
                                <i className="fa-solid fa-pen fs-6"></i>
                            </button>
                            <img
                                src="https://static.vecteezy.com/system/resources/previews/005/544/718/non_2x/profile-icon-design-free-vector.jpg"
                                alt="User"
                                className="rounded-circle me-2"
                                style={{ height: "35px", width: "35px" }}
                            />
                            <span className='ms-1'>{user.name}</span>
                            <p className='text-muted ms-1 mt-1'>Email: {user.email}</p>
                            <p className='ms-1'>Total Blogs: {user.blog}</p>
                        </div>
                    </div>
                </div>

                {/* My Blogs Section */}
                <div className="container tab-pane fade" id="nav-profile" role="tabpanel" aria-labelledby="nav-profile-tab">
                    <div className="row justify-content-center mt-4">
                        {blogs.map((blog, index) => (
                            <div className="col-lg-10 mb-4" key={index}>
                                <div className="card rounded-4 mt-3 border-1 shadow-sm">
                                    <div className="card-header d-flex align-items-center justify-content-between bg-light">
                                        <div className="d-flex align-items-center">
                                            <img src="https://static.vecteezy.com/system/resources/previews/005/544/718/non_2x/profile-icon-design-free-vector.jpg" alt="User" className="rounded-circle me-2" style={{ height: "26px", width: "26px" }} />
                                            <strong>{blog.user.name}</strong>
                                        </div>
                                        <div>
                                            <button className="btn btn-outline-success rounded me-2"
                                                data-bs-toggle="modal" data-bs-target="#staticBlog"
                                                onClick={() => updateBlog(blog._id)}
                                            >Update</button>
                                            <button className="btn btn-outline-danger rounded"
                                                onClick={() => deleteBlog(blog._id)}
                                            >Delete</button>
                                        </div>
                                    </div>
                                    <div className="card-body">
                                        <h4 className="card-title mb-3">{blog.title}</h4>
                                        <p className="card-text text-muted">{blog.description}</p>
                                        <div className="d-flex justify-content-start mt-4">
                                            <button className="btn fs-4 me-3"><i className="fa-regular fa-heart"></i></button>
                                            <button className="btn fs-4 me-3"><i className="fa-regular fa-comment"></i></button>
                                            <button className="btn fs-4"><i className="fa-solid fa-share-nodes"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <EditUserModal />
        </>
    )
}

export default UserSec
