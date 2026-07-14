import React, { useState } from 'react'
import { FaRegHeart } from 'react-icons/fa'
import { FiShoppingBag } from 'react-icons/fi'
import { IoMdCloseCircleOutline } from "react-icons/io";
import { GiHamburgerMenu } from 'react-icons/gi'
import { LuUserRound } from 'react-icons/lu'
import { PiShootingStarFill } from 'react-icons/pi'
import { NavLink, Link, Outlet } from 'react-router'
import { HiHome } from 'react-icons/hi';
import { MdOutlineContactPhone, MdOutlineShoppingCart } from 'react-icons/md';
import { FcAbout } from 'react-icons/fc';
function Routelayout() {
    const [isMenu, setMenu] = useState(false);
    const handleShowMenu = () => {
        setMenu(true);
    }
    const handleCloseMenu = () => {
        setMenu(false);
    }
    return (
        <>
            <div className='bg-black text-white relative'>
                <p className='flex justify-center items-center py-3'>
                    Free shipping on order over
                    <span className='text-red-500'>50$</span>
                    <PiShootingStarFill className='text-orange-500' />
                </p>
            </div>

            <div className='bg-gray-400  '>
                <div className='bg-neutral-200 max-w-7xl mx-auto flex justify-between items-center px-5 py-4 '>
                    <div className='logo flex items-center gap-3 '>
                        <GiHamburgerMenu className='text-2xl md:hidden hover:text-amber-600 hover:cursor-pointer transition-all' onClick={handleShowMenu} />
                        <Link to="/" className='text-xl font-semibold'>KH</Link>
                    </div>

                    {/* navbar */}
                    <div className='nav-bar hidden md:block'>
                        <nav className='flex gap-7 font-semibold '>
                            <NavLink to="/" className={({ isActive }) =>
                                isActive ? "text-amber-600 underline" : "text-black hover:text-amber-500"}>Home</NavLink>

                            <NavLink to="/product" className={({ isActive }) =>
                                isActive ? "text-amber-600 underline" : "text-black hover:text-amber-500"}>Product</NavLink>
                            <NavLink to="/contact" className={({ isActive }) =>
                                isActive ? "text-amber-600 underline" : "text-black hover:text-amber-500"}>Contact</NavLink>
                            <NavLink to="/about" className={({ isActive }) =>
                                isActive ? "text-amber-600 underline" : "text-black hover:text-amber-500"}>About</NavLink>
                        </nav>
                    </div>


                    <div className={`${isMenu ? 'left-0' : '-left-62.5'} bg-slate-500 w-62.5 h-screen absolute z-10 top-0  p-4 transition-all duration-300 md:-left-62.5`}
                    >

                        <div className='w-full h-full'>

                            <div className='flex justify-end '>
                                <IoMdCloseCircleOutline className='text-4xl text-white ' onClick={handleCloseMenu} />
                            </div>
                            <NavLink to="/" className=' flex items-center gap-4 px-2 py-2 hover:bg-slate-600 rounded-xl' onClick={handleCloseMenu}>
                                <HiHome className='text-2xl' />
                                <span className='text-xl font-semibold'>Home </span>
                            </NavLink>
                            <NavLink to="/" className=' flex items-center gap-4 px-2 py-2 hover:bg-slate-600 rounded-xl' onClick={handleCloseMenu}>
                                <MdOutlineShoppingCart className='text-2xl' />
                                <span className='text-xl font-semibold'>Product </span>
                            </NavLink>
                            <NavLink to="/" className=' flex items-center gap-4 px-2 py-2 hover:bg-slate-600 rounded-xl' onClick={handleCloseMenu}>
                                <MdOutlineContactPhone className='text-2xl' />
                                <span className='text-xl font-semibold'>Contact</span>
                            </NavLink>
                            <NavLink to="/" className=' flex items-center gap-4 px-2 py-2 hover:bg-slate-600 rounded-xl' onClick={handleCloseMenu} >
                                <FcAbout className='text-2xl' />
                                <span className='text-xl font-semibold'>About</span>
                            </NavLink>

                        </div>
                    </div>

                    <div className='icon flex gap-3 text-xl' >
                        <FaRegHeart />
                        <LuUserRound />
                        <FiShoppingBag />

                    </div>
                </div>

            </div>
            <Outlet />
        </>
    )
}
export default Routelayout