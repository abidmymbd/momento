import Banner from "./Components/banner";
import Footer from "./Components/footer";
import HomeItemSection from "./Components/homeItemSection";

// Import or define your items (9 items as before)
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
  }
];

export default function Home() {
  return (
    <div>
      {/* Banner Section */}
      <Banner />
      <main>
        {/* New Section under Banner */}
        <HomeItemSection items={items} />
      </main>
    </div>
  );
}
