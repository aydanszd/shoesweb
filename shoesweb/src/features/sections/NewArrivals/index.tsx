import { useState, useEffect } from "react";
import { Star } from "lucide-react";

interface Product {
    id: number;
    name: string;
    price: string;
    img: {
        url: string;
        alternativeText?: string;
    };
}

export default function NewArrivals() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:1337/api/product-hos?populate=*')
            .then(res => res.json())
            .then(data => {
                console.log({ newArrivalsProducts: data.data });
                setProducts(data.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="text-center py-20 mt-24">Loading...</div>;
    }

    return (
        <section className="max-w-7xl mx-auto p-6 mt-24">
            <h2 className="text-5xl font-semibold text-center mb-8">New Arrivals</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div key={product.id} className="bg-white rounded-lg p-3">
                        <div className="w-72 h-56 rounded-md overflow-hidden bg-gray-50">
                            <img
                                src={`http://localhost:1337${product.img.url}`}
                                alt={product.img.alternativeText || product.name}
                                className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                            />
                        </div>

                        <h3 className="mt-4 text-gray-800 font-semibold text-xl">
                            {product.name}
                        </h3>

                        <div className="mt-1 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-gray-800">
                                    ${product.price}.00 USD
                                </p>
                                <p className="text-xs text-gray-400 line-through">
                                    ${(parseFloat(product.price) + 20).toFixed(2)} USD
                                </p>
                            </div>

                            <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                <span className="text-gray-800 text-xs">4.3</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}