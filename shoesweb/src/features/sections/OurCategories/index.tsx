import React, { useRef, useState } from "react";

interface Category {
    name: string;
    img: string;
}

interface Slide {
    id: number;
    image: string;
    title: string;
    subtitle: string;
    tag: string;
}

const categories: Category[] = [
    { name: "Boots", img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a0368f03f08bf146a04fde_eclipse.png" },
    { name: "Formal", img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/6892607b7cd6a58d010644a0_image.png" },
    { name: "Running", img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/689266782aad5ecba3a6bd3b_image%20(5).png" },
    { name: "Oxford", img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a036160123c0be15af5bb7_oxford-2.png" },
    { name: "Sports Shoe", img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a0368f03f08bf146a04fde_eclipse.png" },
    { name: "High Neck", img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/689266bef1c36b117d2613a0_image%20(6).png" },
    { name: "Boots", img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a0368f03f08bf146a04fde_eclipse.png" },
    { name: "Formal", img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/6892607b7cd6a58d010644a0_image.png" },
    { name: "Running", img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/689266782aad5ecba3a6bd3b_image%20(5).png" },
    { name: "Oxford", img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a036160123c0be15af5bb7_oxford-2.png" },
    { name: "Sports Shoe", img: "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a0368f03f08bf146a04fde_eclipse.png" },
];

const Categories: React.FC = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const scrollPositionRef = useRef<number>(0);

    const scroll = (dir: "left" | "right"): void => {
        const { current } = scrollRef;
        if (!current) return;

        const width = current.clientWidth;
        const scrollAmount = width * 0.2;

        const newPos = dir === "left"
            ? Math.max(0, scrollPositionRef.current - scrollAmount)
            : scrollPositionRef.current + scrollAmount;

        scrollPositionRef.current = newPos;
        current.scrollTo({ left: newPos, behavior: "smooth" });
    };

    return (
        <section className="py-16 px-6 bg-white w-full mt-[50px]">
            <div className="w-full mx-auto max-w-full relative">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-5xl font-semibold ml-80">Our Categories</h2>
                    <div className="flex gap-2 mr-[300px]">
                        <button
                            onClick={() => scroll("left")}
                            className="p-3 rounded-[10px] border border-gray-200 hover:bg-gray-100 transition shadow-sm"
                            aria-label="Previous categories"
                        >
                            &#8592;
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="p-3 rounded-[10px] border border-gray-200 hover:bg-gray-100 transition shadow-sm"
                            aria-label="Next categories"
                        >
                            &#8594;
                        </button>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto gap-6 w-full pb-4 mt-13"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {categories.map((cat, index) => (
                        <div
                            key={index}
                            className="shrink-0 bg-gray-100 rounded-xl p-4 flex flex-col items-center cursor-pointer"
                        >
                            <img
                                src={cat.img}
                                alt={cat.name}
                                className="h-66 w-[260px] object-cover mb-3"
                            />
                            <p className="font-semibold text-[18px] text-black text-left w-full">{cat.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const slides: Slide[] = [
    {
        id: 1,
        image: "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/689f6c65aacca81a46e142c0_Offer-Frame-two.png",
        title: "15% OFF!",
        subtitle: "Refined Classics! Imported From USA",
        tag: "Weekend Offer",
    },
    {
        id: 2,
        image: "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/689f6c65381608ffd59aca70_Offer-Frame-one.png",
        title: "New Arrivals!",
        subtitle: "TurboTrainers! Grab The Latest Shoes",
        tag: "Weekend Offer",
    },
    {
        id: 3,
        image: "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/689f6c65b2cc4aa2b920c790_Offer-Frame-three.png",
        title: "Exclusive Offer!",
        subtitle: "Summit Sneakers! Hottest Deals Of The Month",
        tag: "Weekend Offer",
    },
];

const Slider: React.FC = () => {
    const [current, setCurrent] = useState<number>(0);

    const nextSlide = (): void => {
        setCurrent((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = (): void => {
        setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <div className="w-full max-w-7xl mx-auto overflow-hidden relative rounded-2xl h-[550px]">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute top-0 left-0 w-full h-full transition-opacity duration-700 ease-in-out ${index === current ? "z-10" : "opacity-0 z-0"
                        }`}
                >
                    <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-[550px] object-cover rounded-2xl"
                    />

                    <div className="absolute top-0 left-0 w-full h-full bg-black/40 rounded-2xl"></div>

                    <div className="absolute top-1/2 -translate-y-1/2 left-10 text-white w-[350px]">
                        <span className="bg-white text-black text-sm px-3 py-2 rounded-lg font-semibold">
                            {slide.tag}
                        </span>
                        <h2 className="text-5xl font-bold mt-4">{slide.title}</h2>
                        <p className="text-[22px] mt-2">{slide.subtitle}</p>
                    </div>
                </div>
            ))}


            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`w-3 h-3 rounded-full ${current === i ? "bg-white" : "bg-white/50"
                            }`}
                        aria-label={`Go to slide ${i + 1}`}
                    ></button>
                ))}
            </div>
        </div>
    );
};
const App: React.FC = () => {
    return (
        <div className="min-h-screen">
            <Categories />
            <div className="py-8">
                <Slider />
            </div>
        </div>
    );
};

export default App;