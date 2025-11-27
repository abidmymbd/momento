"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const items = [
    {
        id: 1,
        title: "Item One",
        description: "This is a short description of item one.",
        price: "$19.99",
        image: "/productImg.jpg",
    },
    {
        id: 2,
        title: "Item Two",
        description: "Short description of item two, with more details.",
        price: "$29.99",
        image: "/productImg.jpg",
    },
    {
        id: 3,
        title: "Item Three",
        description: "Lorem ipsum dolor sit amet, short text here.",
        price: "$24.99",
        image: "/productImg.jpg",
    },
    {
        id: 4,
        title: "Item Four",
        description: "Another short description for item four.",
        price: "$15.99",
        image: "/productImg.jpg",
    },
    {
        id: 5,
        title: "Item Five",
        description: "Short description for item five.",
        price: "$9.99",
        image: "/productImg.jpg",
    },
    {
        id: 6,
        title: "Item Six",
        description: "This item has a small description too.",
        price: "$12.99",
        image: "/productImg.jpg",
    },
    {
        id: 7,
        title: "Item Seven",
        description: "A brief description of item seven for display.",
        price: "$18.99",
        image: "/productImg.jpg",
    },
    {
        id: 8,
        title: "Item Eight",
        description: "Short description of item eight, nice and concise.",
        price: "$21.99",
        image: "/productImg.jpg",
    },
    {
        id: 9,
        title: "Item Nine",
        description: "Item nine has a small overview text for users.",
        price: "$16.99",
        image: "/productImg.jpg",
    },
];

export default function ItemListPage() {

    return (
        <div className="max-w-7xl mx-auto p-5">
            {/* Page Title & Description */}
            <div className="mb-6 text-center">
                <h1 className="text-4xl text-[#8076a3]  font-bold mb-2">Our Items</h1>
                <p className="text-gray-600">Browse through our collection of amazing items.</p>
            </div>

            {/* Grid of Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow rounded-lg overflow-hidden"
                    >
                        <div className="relative h-48">
                            <Image src={item.image} alt={item.title} fill className="object-cover" />
                        </div>
                        <div className="p-4">
                            <h2 className="font-semibold text-lg mb-1">{item.title}</h2>
                            <p className="text-gray-600 text-sm line-clamp-2 mb-2">{item.description}</p>
                            <div className="flex justify-between items-center">
                                <span className="font-bold">{item.price}</span>
                                <button
                                    // href={`/item/${item.id}`}
                                    className="btn btn-sm bg-[#8076a3] text-white">Details</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
