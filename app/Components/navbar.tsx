"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";

const Navbar = ({ user }) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Outside click handle (simple)
    useEffect(() => {
        function closeDropdown(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        }

        document.addEventListener("click", closeDropdown);
        return () => document.removeEventListener("click", closeDropdown);
    }, []);

    return (
        <div className="navbar bg-base-100 sticky top-0 z-50 shadow-md">

            {/* Left - Logo */}
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                            fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>

                    {/* Mobile menu */}
                    <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/item-list">Item List</Link></li>
                        <li><Link href="/about">About</Link></li>
                        <li><Link href="/contact">Contact</Link></li>

                        {user && (
                            <>
                                <li className="font-medium text-gray-700">{user.displayName || user.email}</li>
                                <li><Link href="/add-product">Add Product</Link></li>
                                <li><Link href="/manage-products">Manage Products</Link></li>
                            </>
                        )}
                    </ul>
                </div>

                <Link href="/"><span className="text-2xl text-[#8076a3] font-bold">Momento</span></Link>
            </div>

            {/* Middle - Routes */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/item-list">Item List</Link></li>
                    <li><Link href="/about">About</Link></li>
                    <li><Link href="/contact">Contact</Link></li>
                </ul>
            </div>

            {/* Right - Login or User */}
            <div className="navbar-end">
                {!user ? (
                    <Link href="/login" className="btn bg-[#8076a3] text-white font-semibold">Login</Link>
                ) : (
                    <div className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className="btn btn-ghost p-0"
                        >
                            <FaUserCircle className="text-3xl text-gray-700" />
                        </button>

                        {dropdownOpen && (
                            <ul className="absolute right-0 mt-2 w-52 bg-base-100 border border-gray-200 rounded shadow-lg py-2 z-50 transition-all duration-200">
                                {/* Name / email */}
                                <li className="px-4 py-2 font-medium text-gray-700">
                                    {user.displayName || user.email}
                                </li>

                                <li>
                                    <Link href="/add-product" className="block px-4 py-2 hover:bg-gray-100">
                                        Add Product
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/manage-products" className="block px-4 py-2 hover:bg-gray-100">
                                        Manage Products
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </div>
                )}
            </div>

        </div>
    );
};

export default Navbar;
