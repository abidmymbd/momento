// // app/item/[id]/page.tsx
// import Image from "next/image";
// import { notFound } from "next/navigation";

// const items = [
//     {
//         id: 1,
//         title: "Item One",
//         description: "This is a short description of item one.",
//         price: "$19.99",
//         image: "/productImg.jpg",
//     },
//     {
//         id: 2,
//         title: "Item Two",
//         description: "Short description of item two, with more details.",
//         price: "$29.99",
//         image: "/productImg.jpg",
//     },
//     {
//         id: 3,
//         title: "Item Three",
//         description: "Lorem ipsum dolor sit amet, short text here.",
//         price: "$24.99",
//         image: "/productImg.jpg",
//     },
//     {
//         id: 4,
//         title: "Item Four",
//         description: "Another short description for item four.",
//         price: "$15.99",
//         image: "/productImg.jpg",
//     },
//     {
//         id: 5,
//         title: "Item Five",
//         description: "Short description for item five.",
//         price: "$9.99",
//         image: "/productImg.jpg",
//     },
//     {
//         id: 6,
//         title: "Item Six",
//         description: "This item has a small description too.",
//         price: "$12.99",
//         image: "/productImg.jpg",
//     },
//     {
//         id: 7,
//         title: "Item Seven",
//         description: "A brief description of item seven for display.",
//         price: "$18.99",
//         image: "/productImg.jpg",
//     },
//     {
//         id: 8,
//         title: "Item Eight",
//         description: "Short description of item eight, nice and concise.",
//         price: "$21.99",
//         image: "/productImg.jpg",
//     },
//     {
//         id: 9,
//         title: "Item Nine",
//         description: "Item nine has a small overview text for users.",
//         price: "$16.99",
//         image: "/productImg.jpg",
//     },
// ];

// interface Props {
//     params: { id: string };
// }

// export default function ItemDetailsPage({ params }: Props) {
//     const itemId = parseInt(params.id);  // ✅ safe in server component
//     const item = items.find((i) => i.id === itemId);

//     if (!item) return notFound();  // 404 if not found

//     return (
//         <div className="max-w-5xl mx-auto p-5">
//             <button onClick={() => window.history.back()} className="btn mb-5 bg-gray-200 text-gray-800 hover:bg-gray-300">
//                 ← Back
//             </button>

//             <div className="relative w-full h-96 mb-5 rounded-lg overflow-hidden shadow-md">
//                 <Image src={item.image} alt={item.title} fill className="object-cover" />
//             </div>

//             <h1 className="text-4xl font-bold mb-3">{item.title}</h1>
//             <p className="text-gray-700 mb-4">{item.description}</p>

//             <div className="flex flex-col sm:flex-row gap-4 text-gray-600 mb-5">
//                 <span><strong>Price:</strong> {item.price}</span>
//             </div>
//         </div>
//     );
// }
