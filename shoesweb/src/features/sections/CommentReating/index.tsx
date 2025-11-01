import React from "react";

export default function Testimonials() {
    return (
        <section className="px-6 py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl font-bold text-gray-900 mb-12">
                    What People Says
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-gray-200 rounded-2xl shadow-sm p-6 flex flex-col sm:flex-row items-center gap-6">
                        <div className="w-full sm:w-60 h-80 rounded-xl overflow-hidden shrink-0">
                            <img
                                src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/68a1f697a855547004670bcf_263e7fc5d2420ad9299a110f78131c67a0b745b3.jpg"
                                alt="white shoes"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="flex-1">
                            <p className="text-black font-medium text-xl  leading-relaxed mb-6">
                                “Finding shoes that fit well is always a struggle for me. But here,
                                the sizing guide was spot on and the shoes feel custom-made. Highly recommend!”
                            </p>

                            <div className="flex items-center gap-3 mt-18">
                                <img
                                    src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/68935d2912795d5a43a13801_Ellipse%202%20(1).png"
                                    alt="Mason Jack"
                                    className="w-10 h-10 rounded-full object-cover"
                                />
                                <div>
                                    <h4 className="font-semibold text-gray-900">Mason Jack</h4>
                                    <div className="flex items-center text-orange-400 text-sm mt-1">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <svg
                                                key={i}
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                className="w-4 h-4"
                                            >
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.96c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.701 2.584c-.784.57-1.84-.197-1.54-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.312 9.387c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.96z" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-200 rounded-2xl shadow-sm p-6 flex flex-col sm:flex-row items-center gap-6">
                        <div className="w-full sm:w-60 h-80 rounded-xl overflow-hidden shrink-0">
                            <img
                                src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/68a09ff49bd5ca0f002e9160_testimonial-3.png"
                                alt="gray sneakers"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="flex-1">
                            <p className="text-black font-medium text-xl leading-relaxed mb-6">
                                “I’ve never worn shoes this stylish that also feel like walking on clouds.
                                The quality is top-notch, and I get compliments everywhere I go!”
                            </p>

                            <div className="flex items-center gap-3 mt-16">
                                <img
                                    src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/68a09cad8bbd3e84a18dc902_6f59301a62fbf9bc224efbfdc89a3d0a2e0790a4-p-500.png"
                                    alt="Avery Wyatt"
                                    className="w-10 h-10 rounded-full object-cover"
                                />
                                <div>
                                    <h4 className="font-semibold text-gray-900">Avery Wyatt</h4>
                                    <div className="flex items-center text-orange-400 text-sm mt-1">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <svg
                                                key={i}
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                                className="w-4 h-4"
                                            >
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.96c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.701 2.584c-.784.57-1.84-.197-1.54-1.118l1.287-3.96a1 1 0 00-.364-1.118L2.312 9.387c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.96z" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
