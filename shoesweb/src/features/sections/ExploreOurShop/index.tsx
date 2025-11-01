import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface Product {
    id: number;
    name: string;
    price: string | number;
    image?: { url: string }[];
    product_category?: { id: number; name: string };
    product_colors?: { id: number; name: string }[];
}

interface Category {
    id: number;
    name: string;
}

interface Color {
    id: number;
    name: string;
}

interface PriceRange {
    label: string;
    min: number;
    max: number;
}

export default function ProductFilterLayout() {
    const [openSections, setOpenSections] = useState({
        categories: true,
        price: false,
        color: false,
    });

    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [colors, setColors] = useState<Color[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
    const [selectedPrices, setSelectedPrices] = useState<PriceRange[]>([]);
    const [selectedColors, setSelectedColors] = useState<number[]>([]);

    const priceRanges: PriceRange[] = [
        { label: "$0 - $100", min: 0, max: 100 },
        { label: "$101 - $200", min: 101, max: 200 },
        { label: "$201 - $300", min: 201, max: 300 },
        { label: "$301 - $400", min: 301, max: 400 },
        { label: "$401 - $500", min: 401, max: 500 },
        { label: "$501 - $600", min: 501, max: 600 },
    ];

    useEffect(() => {
        Promise.all([
            fetch('http://localhost:1337/api/products?populate=*').then(r => r.json()),//JSON=>object
            fetch('http://localhost:1337/api/product-categories').then(r => r.json()),
            fetch('http://localhost:1337/api/product-colors').then(r => r.json())
        ])
        .then(([productsData, categoriesData, colorsData]) => {
            console.log({
                products: productsData.data,
                categories: categoriesData.data,
                colors: colorsData.data
            });
            setProducts(productsData.data || []);
            setCategories(categoriesData.data || []);
            setColors(colorsData.data || []);
            setLoading(false);
        })
        .catch(err => {
            console.error('Error:', err);
            setLoading(false);
        });
    }, []);

    //qosa klik
    const toggleSection = (section: 'categories' | 'price' | 'color') => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const toggleCategory = (id: number) => {
        setSelectedCategories(prev => 
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    };

    const togglePrice = (range: PriceRange) => {
        setSelectedPrices(prev => {
            const exists = prev.find(p => p.label === range.label);
            return exists ? prev.filter(p => p.label !== range.label) : [...prev, range];
        });
    };

    const toggleColor = (id: number) => {
        setSelectedColors(prev =>
            prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
        );
    };

    const filteredProducts = products.filter(product => {
        if (selectedCategories.length > 0 && 
            (!product.product_category || !selectedCategories.includes(product.product_category.id))) {
            return false;
        }

        if (selectedPrices.length > 0) {
            const price = parseFloat(product.price.toString());
            if (!selectedPrices.some(range => price >= range.min && price <= range.max)) {
                return false;
            }
        }

        if (selectedColors.length > 0 && 
            !product.product_colors?.some(color => selectedColors.includes(color.id))) {
            return false;
        }

        return true;
    });

    const getImageUrl = (product: Product) => {
        return product.image?.[0]?.url 
            ? `http://localhost:1337${product.image[0].url}`
            : 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop';
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl text-gray-600">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-6 mt-12">
            <div className="mb-6">
                <h1 className="text-7xl text-center font-bold text-gray-900 mb-12">Explore Our Shop</h1>
            </div>
            <div className="max-w-7xl mx-auto">
                <div className="flex gap-6 mt-17">
                    <aside className="w-80 space-y-4 shrink-0">
                        <div className="border border-gray-300 rounded-lg px-5 py-4 bg-white">
                            <button
                                type="button"
                                onClick={() => toggleSection("categories")}
                                className="flex items-center justify-between w-full text-black font-semibold"
                            >
                                <span>Categories</span>
                                <ChevronDown
                                    className={`w-5 h-5 transition-transform duration-300 ${openSections.categories ? "rotate-180" : ""}`}
                                />
                            </button>

                            {openSections.categories && (
                                <ul className="mt-4 space-y-2">
                                    {categories.map((cat, index) => (
                                        <li key={cat.id}>
                                            <label className="flex items-center justify-between cursor-pointer group">
                                                <span className="text-sm text-gray-700 group-hover:text-black">
                                                    {cat.name}
                                                </span>
                                                <input
                                                    type="checkbox"
                                                    checked={selectedCategories.includes(cat.id)}
                                                    onChange={() => toggleCategory(cat.id)}
                                                    className="w-4 h-4 rounded-full appearance-none border-2 border-gray-300 bg-white checked:bg-black checked:border-black cursor-pointer relative after:content-['✓'] after:absolute after:inset-0 after:flex after:items-center after:justify-center after:text-white after:text-xs after:opacity-0 checked:after:opacity-100"
                                                />
                                            </label>
                                            {index < categories.length - 1 && (
                                                <div className="border-b border-gray-200 mt-2"></div>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="border border-gray-300 rounded-lg px-5 py-4 bg-white">
                            <button
                                type="button"
                                onClick={() => toggleSection("price")}
                                className="flex items-center justify-between w-full text-black font-semibold"
                            >
                                <span>Price Ranges</span>
                                <ChevronDown
                                    className={`w-5 h-5 transition-transform duration-300 ${openSections.price ? "rotate-180" : ""}`}
                                />
                            </button>

                            {openSections.price && (
                                <ul className="mt-4 space-y-2">
                                    {priceRanges.map((price, index) => (
                                        <li key={price.label}>
                                            <label className="flex items-center justify-between cursor-pointer group">
                                                <span className="text-sm text-gray-700 group-hover:text-black">
                                                    {price.label}
                                                </span>
                                                <input
                                                    type="checkbox"
                                                    checked={selectedPrices.some(p => p.label === price.label)}
                                                    onChange={() => togglePrice(price)}
                                                    className="w-4 h-4 rounded-full appearance-none border-2 border-gray-300 bg-white checked:bg-black checked:border-black cursor-pointer relative after:content-['✓'] after:absolute after:inset-0 after:flex after:items-center after:justify-center after:text-white after:text-xs after:opacity-0 checked:after:opacity-100"
                                                />
                                            </label>
                                            {index < priceRanges.length - 1 && (
                                                <div className="border-b border-gray-200 mt-2"></div>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="border border-gray-300 rounded-lg px-5 py-4 bg-white">
                            <button
                                type="button"
                                onClick={() => toggleSection("color")}
                                className="flex items-center justify-between w-full text-black font-semibold"
                            >
                                <span>Color</span>
                                <ChevronDown
                                    className={`w-5 h-5 transition-transform duration-300 ${openSections.color ? "rotate-180" : ""}`}
                                />
                            </button>

                            {openSections.color && (
                                <ul className="mt-4 space-y-2">
                                    {colors.map((color, index) => (
                                        <li key={color.id}>
                                            <label className="flex items-center justify-between cursor-pointer group">
                                                <span className="text-sm text-gray-700 group-hover:text-black">
                                                    {color.name}
                                                </span>
                                                <input
                                                    type="checkbox"
                                                    checked={selectedColors.includes(color.id)}
                                                    onChange={() => toggleColor(color.id)}
                                                    className="w-4 h-4 rounded-full appearance-none border-2 border-gray-300 bg-white checked:bg-black checked:border-black cursor-pointer relative after:content-['✓'] after:absolute after:inset-0 after:flex after:items-center after:justify-center after:text-white after:text-xs after:opacity-0 checked:after:opacity-100"
                                                />
                                            </label>
                                            {index < colors.length - 1 && (
                                                <div className="border-b border-gray-200 mt-2"></div>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {(selectedCategories.length > 0 || selectedPrices.length > 0 || selectedColors.length > 0) && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedCategories([]);
                                    setSelectedPrices([]);
                                    setSelectedColors([]);
                                }}
                                className="w-full px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition"
                            >
                                Clear All Filters
                            </button>
                        )}
                    </aside>

                    <main className="flex-1">
                        {filteredProducts.length === 0 ? (
                            <div className="text-center py-20">
                                <p className="text-xl text-gray-500">No products found matching your filters.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-3 gap-6">
                                {filteredProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition group"
                                    >
                                        <div className="aspect-square overflow-hidden">
                                            <img
                                                src={getImageUrl(product)}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-semibold text-black">{product.name}</h3>
                                            <div className="flex items-center justify-between mt-2">
                                                <span className="text-lg font-bold text-gray-900">
                                                    ${product.price}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}