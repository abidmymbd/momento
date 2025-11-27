"use client";

import Image from "next/image";
import Link from "next/link";

const HomeItemSection = ({ items }) => {
    // শুধু প্রথম 6টা item দেখাচ্ছে
    const displayItems = items.slice(0, 6);

    return (
        <div className="max-w-7xl mx-auto py-8 my-12">
            {/* Section Title */}
            <div className="text-center mb-6">
                <h2 className="text-3xl text-[#8076a3] font-bold mb-2">Featured Items</h2>
                <p className="text-gray-600">Check out our top products from the collection</p>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
                {/* Search Bar */}
                <input
                    type="text"
                    placeholder="Search items..."
                    className="input input-bordered w-full sm:w-1/2"
                />

                {/* Category Filter */}
                <select className="select select-bordered w-full sm:w-1/4">
                    <option value="">All Categories</option>
                    <option value="category1">Category 1</option>
                    <option value="category2">Category 2</option>
                    <option value="category3">Category 3</option>
                </select>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {displayItems.map((item) => (
                    <div key={item.id} className="card bg-base-100 shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
                        <div className="relative h-48">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                            <p className="text-gray-600 text-sm line-clamp-2 mb-2">{item.description}</p>
                            <div className="flex justify-between items-center">
                                <span className="font-bold">{item.price}</span>
                                <Link href={`/item/${item.id}`} className="btn btn-sm bg-[#8076a3] text-white">Details</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomeItemSection;
