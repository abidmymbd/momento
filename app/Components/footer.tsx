"use client";

import Link from "next/link";
import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-gray-100 text-gray-700 py-6 mt-10">
            <div className="max-w-7xl mx-auto px-5 flex flex-col sm:flex-row justify-between items-center">
                {/* Logo */}
                <div>
                    <Link href="/"><span className="text-2xl text-[#8076a3] font-bold">Momento</span></Link>
                </div>

                {/* Social Icons */}
                <div className="flex gap-4 mb-4 sm:mb-0">
                    <a href="#" className="hover:text-[#8076a3]">
                        <FaFacebookF />
                    </a>
                    <a href="#" className="hover:text-[#8076a3]">
                        <FaTwitter />
                    </a>
                    <a href="#" className="hover:text-[#8076a3]">
                        <FaInstagram />
                    </a>
                </div>

                {/* Copyright */}
                <div className="text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Momento. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
