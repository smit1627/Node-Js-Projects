import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {

  const [user, setuser] = useState()
  const Navigate = useNavigate()
  const getUser = async () => {
    try {
      // const id = JSON.parse(localStorage.getItem("userId"))
      const active =  JSON.parse(localStorage.getItem("userid"))  
      const res = await axios.get(`http://127.0.0.1:3000/getParticularUser/${active}`);
      setuser(res.data.name)
      // console.log(res.data);
    } catch (error) {
      console.log(error);

    }
  }
useEffect(() => {
  
getUser()
}, [])




  return (
    <nav className="navbar navbar-expand-lg navbar-light navbar-medium sticky-top px-4 ">
      {/* Left Side - Logo */}
      <Link className="navbar-brand"  to={"/home"}>
        <img
          src={"https://png.pngtree.com/png-clipart/20231115/original/pngtree-red-blog-logo-title-graphic-photo-png-image_13561577.png"}
          alt="Logo"
          width="90"
          height="45"
          className="d-inline-block align-top"
        />

      </Link>

      {/* Right Side - Button */}
      {/* Right Side - Icons */}
      <div className="ms-auto d-flex align-items-center">
        <Link className="text-decoration-none me-4 text-black" to="/blog">
          <i className="fa-solid fa-pen fs-6"></i>
        </Link>

        <Link className="text-decoration-none me-4 text-black" to="#">
          <i className="fa-regular fa-bell fs-6"></i>
        </Link>

        {/* Dropdown */}
        <div className="dropdown">
          <Link
            className=" text-text-decoration-none text-dark dropdown-toggle "
            id="navbarDropdownMenuLink"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i className="fa-regular fa-user fs-6"></i>
          </Link>
          <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdownMenuLink">
            <li>
              <Link className="dropdown-item"      style={{cursor:"pointer"}}   to={"/User"}>{user}</Link>
            </li>
            <li>
              <Link to={"/"} className="dropdown-item text-danger"
                // onClick={() => {
                //   localStorage.removeItem("userId");
                //   Navigate("/Login")
                // }}
              >
                Log Out
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar