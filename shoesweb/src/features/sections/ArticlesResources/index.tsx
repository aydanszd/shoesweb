import React from "react";
const articles = [
  {
    id: 1,
    category: "Entertainment",
    date: "April 20, 2025",
    title: "Budget Travel: Exploring the World Affordably",
    img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/68936f69d26c6e5db9cc1769_image%20(21).png",
  },
  {
    id: 2,
    category: "Technology",
    date: "May 1, 2025",
    title: "Improving Sleep Hygiene for Better Rest",
    img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/68aadb260f8df4cb22ccfd94_image.png",
  },
  {
    id: 3,
    category: "Social Issues",
    date: "June 12, 2025",
    title: "Top 10 Rendering Software for Stunning Visuals",
    img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/68936ff678d0bc75fa61f4b1_image%20(23).png",
  },
  {
    id: 4,
    category: "Fashion Guide",
    date: "July 7, 2025",
    title: "10 must-have wardrobe staples every fashion Lover",
    img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/6893702aa38c9ed97b708268_image%20(24).png",
  },
];

const ArticlesSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 mt-[30px] ">
      <h2 className="text-5xl font-bold text-center mb-8">
        Articles & Resources
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {articles.map((item) => (
          <div
            key={item.id}
            className="group cursor-pointer"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full rounded-xl h-60 object-cover shadow-sm group-hover:shadow-md transition"
            />
            <div className="pt-4 ">
              <p className="text-sm text-gray-500 mb-1">
                {item.category} · {item.date}
              </p>
              <h3 className=" mt-2 leading-[1.6]
              text-base font-semibold text-gray-800  group-hover:text-black">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ArticlesSection;