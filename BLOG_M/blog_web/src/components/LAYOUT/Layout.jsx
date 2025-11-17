import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const Layout = ({ children }) => {
    return (
        <>
            <header>
                <Navbar></Navbar>
            </header>
            <main>
                {children}
            </main>
            <footer>
                {/* <Footer></Footer> */}
            </footer>
        </>
    )
}

export default Layout