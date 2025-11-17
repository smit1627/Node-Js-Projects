import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import { Await, Link, useNavigate } from 'react-router-dom'
import CommentModal from '../Comment/CommentModal';
import { CiSearch } from "react-icons/ci";
import { gsap } from 'gsap';

const HomeSection = () => {
    const [blogs, setBlogs] = useState([])
    const [selectBlogId, setselectBlogId] = useState("")
    const [follow, setfollow] = useState([])
    const [searchInput, setsearchInput] = useState("")
    const Navigate = useNavigate()
    const listRef = useRef(null)

    // follow section 
    const loginUser = JSON.parse(localStorage.getItem("userid"))
    // console.log(loginUser);

    const handleFollow = async (Id) => {
        try {
            const followDetail = {
                followto: Id,
                followby: loginUser
            }
            await axios.post("http://localhost:3001/Follow", followDetail);
            getFollowData();  // update state after follow
        } catch (error) {
            console.log("Follow error:", error);
        }
    }


    // get data from post 


    const getFollowData = async () => {
        try {
            const res = await axios.get("http://localhost:3001/Follow")
            setfollow(res.data)
        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        getFollowData()
    }, [])


    const handleBlogId = (id) => {
        setselectBlogId(id)
    }

    const getData = async () => {
        try {
            const result = await axios.get("http://127.0.0.1:3000/getBlogs")
            // console.log(result.data)
            setBlogs(result.data)
        } catch (error) {
            console.error("Error fetching blogs:", error)
        }
    }

    const handleLike = async (blogId) => {
        try {
            const userId = JSON.parse(localStorage.getItem("userid"));
            const res = await axios.post(`http://127.0.0.1:3000/blog/${blogId}/like`, { userId });
            setBlogs(prev => prev.map(b => {
                if (b._id !== blogId) return b;
                const liked = res.data.liked;
                const currentLikes = Array.isArray(b.likes) ? b.likes : [];
                if (liked) {
                    return { ...b, likes: [...currentLikes, userId] }
                } else {
                    return { ...b, likes: currentLikes.filter(id => id !== userId) }
                }
            }));
        } catch (error) {
            console.log("Like error:", error);
        }
    }

    const handleShare = async (blogId) => {
        try {
            const userId = JSON.parse(localStorage.getItem("userid"));
            const res = await axios.post(`http://127.0.0.1:3000/blog/${blogId}/share`, { userId });
            setBlogs(prev => prev.map(b => {
                if (b._id !== blogId) return b;
                const currentShares = Array.isArray(b.shares) ? b.shares : [];
                return { ...b, shares: [...currentShares, { userId, createdAt: new Date().toISOString() }] }
            }));
            // Optional: system share dialog
            if (navigator.share) {
                const blog = blogs.find(b => b._id === blogId);
                navigator.share({
                    title: blog?.title || 'Blog',
                    text: blog?.description?.slice(0, 120) || 'Check this out',
                    url: window.location.origin
                }).catch(() => {});
            }
        } catch (error) {
            console.log("Share error:", error);
        }
    }

    useEffect(() => {
        getData()
    }, [])

    const filterData = blogs.filter((blog) => {
        // return blog.title.toLowerCase()===searchInput.toLowerCase() || blog.description.toLowerCase()===searchInput.toLowerCase()
        return blog.title.toLowerCase().includes(searchInput) || blog.description.toLowerCase().includes(searchInput)
    })

    // Entrance animation for cards
    useEffect(() => {
        if (!listRef.current) return;
        const ctx = gsap.context(() => {
            gsap.from('.home-card', {
                opacity: 0,
                y: 24,
                duration: 0.5,
                stagger: 0.06,
                ease: 'power2.out'
            });
        }, listRef);
        return () => ctx.revert();
    }, [blogs.length, searchInput])

    return (
        <div className="container-fluid mt-3">
            <div className="d-flex justify-content-start mb-4 ms-5 mt-2">
                <div className="input-group w-50 shadow-sm">
                    <input
                        type="text"
                        className="form-control rounded-start-pill px-4 py-2"
                        placeholder="Search here..."
                        onChange={(e) => setsearchInput(e.target.value)}
                    />
                    <span className="input-group-text bg-white rounded-end-pill px-4">
                        <CiSearch size={20} />
                    </span>
                </div>
            </div>

            <div className="container" ref={listRef}>
                <div className="row justify-content-center">
                    {filterData.map((blog, index) => (
                        <div className="col-lg-10 mb-4 home-card" key={index}>
                            <div className="card rounded-4 mt-3 border-1 medium-elev">

                                {/* Card Header */}
                                <div className="card-header border-bottom-0 d-flex align-items-center justify-content-between bg-light">
                                    <div className="d-flex align-items-center" >
                                        <img
                                            src="https://static.vecteezy.com/system/resources/previews/005/544/718/non_2x/profile-icon-design-free-vector.jpg"
                                            alt="User"
                                            className="rounded-circle me-2"
                                            style={{ height: "26px", width: "26px" }}
                                        />
                                        {/* <strong>{blog.user || "Unknown User"}</strong> */}
                                        {/* <strong>{blog.user.name || "Unknown User"}</strong> */}
                                        <strong>{blog.user?.name || "Unknown User"}</strong>
                                    </div>
                                    {/* <button className="btn btn-outline-success rounded"
                                        onClick={() => handleFollow(blog.user._id)}
                                    >Follow</button> */}
                                    {(() => {
                                        const blogUserId = blog.user?._id;

                                        // Hide button if it's the current user's blog
                                        if (!blogUserId || blogUserId === loginUser) return null;

                                        const isFollowed = follow.some(f => f.followby === loginUser && f.followto === blogUserId);
                                        const isFollowBack = follow.some(f => f.followby === blogUserId && f.followto === loginUser);

                                        if (isFollowed) {
                                            return (
                                                <button className="btn btn-success px-3 rounded-5" disabled>
                                                    Followed
                                                </button>
                                            );
                                        } else if (isFollowBack) {
                                            return (
                                                <button
                                                    className="btn btn-warning px-3 rounded-5"
                                                    onClick={() => handleFollow(blogUserId)}
                                                >
                                                    Follow Back
                                                </button>
                                            );
                                        } else {
                                            return (
                                                <button
                                                    className="btn btn-outline-success px-3 rounded-5"
                                                    onClick={() => handleFollow(blogUserId)}
                                                >
                                                    Follow
                                                </button>
                                            );
                                        }
                                    })()}

                                </div>


                                {/* Card Body */}
                                <div className="card-body">
                                    <h4 className="card-title mb-3">{blog.title || "Untitled Blog"}</h4>
                                    <p className="card-text  text-muted text-truncate">
                                        {blog.description || "No content available."}
                                    </p>

                                    {/* Action Buttons */}
                                    <div className="d-flex justify-content-start align-items-center gap-3 mt-4">
                                        <button className="btn fs-6 d-flex align-items-center gap-2"
                                            onClick={() => handleLike(blog._id)}>
                                            <i className="fa-regular fa-heart"></i>
                                            <span className="text-muted">{Array.isArray(blog.likes) ? blog.likes.length : 0}</span>
                                        </button>
                                        <button className="btn fs-4 me-3" data-bs-toggle="modal" data-bs-target="#staticBackdrop"
                                            onClick={() => handleBlogId(blog._id)}>
                                            <i className="fa-regular fa-comment"></i>
                                        </button>
                                        <span className="text-muted small">{Array.isArray(blog.comments) ? blog.comments.length : 0} comments</span>
                                        <button className="btn fs-6 d-flex align-items-center gap-2"
                                            onClick={() => handleShare(blog._id)}>
                                            <i className="fa-solid fa-share-nodes"></i>
                                            <span className="text-muted">{Array.isArray(blog.shares) ? blog.shares.length : 0}</span>
                                        </button>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <CommentModal particularBlogId={selectBlogId} />
        </div>
    )
}

export default HomeSection
