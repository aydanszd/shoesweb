import { Link } from "react-router";
import { Search, ShoppingBag, User } from "lucide-react";

const Header = () => {
    return (
        <header className="border-b border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto flex items-center justify-between py-2.5 px-4 xl:px-0 flex-wrap ">
                <div className="w-6/12 sm:w-4/12 md:w-3/12 flex items-center">
                    <Link
                        to="/"
                        className="font-serif text-2xl sm:text-3xl tracking-[4px] font-bold text-gray-900 border-r border-gray-300 pr-3"
                    >
                        <img
                            className="h-10 sm:h-9 w-auto"
                            src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/6891d3fc55b949949257a5df_Logo.svg"
                            alt="Arch Interior Logo"
                        />
                    </Link>
                </div>

                <nav className="hidden md:flex w-6/12 justify-center text-[14px]">
                    <ul className="flex items-center gap-13">
                        <li>
                            <Link to="/shop" className="text-gray-900 hover:text-gray-900 font-[Zalando Sans SemiExpanded]">
                                Shop
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="text-gray-900 hover:text-gray-900 font-[Zalando Sans SemiExpanded]">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to="/blog" className="text-gray-900 hover:text-gray-900 font-[Zalando Sans SemiExpanded]">
                                Blog
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact" className="text-gray-900 hover:text-gray-900 font-[Zalando Sans SemiExpanded]">
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact" className="text-gray-900 hover:text-gray-900 font-[Zalando Sans SemiExpanded]">
                                Categories
                            </Link>
                        </li>
                    </ul>
                </nav>

                <div className="w-6/12 sm:w-4/12 md:w-3/12 flex justify-end items-center gap-6">
                    <Link to="/cart" className="relative" aria-label="Shopping cart">
                        <ShoppingBag className="w-5 h-5 text-black" />
                        <span className="absolute -top-2 -right-2 bg-black text-white text-xs font-semibold rounded-full px-1.5 py-0.3">
                            2
                        </span>
                    </Link>

                    <Link to="/search" className="relative" aria-label="Search">
                        <Search className="w-5 h-5 text-black" />
                    </Link>

                    <Link to="/profile" className="relative" aria-label="User profile">
                        <User className="w-5 h-5 text-black" />
                    </Link>
                </div>

                <div className="w-full flex md:hidden mt-3">
                    <div className="relative w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black w-5 h-5" />
                        <input
                            type="search"
                            placeholder="Search..."
                            className="w-full rounded-full bg-[#F9FAFB] border border-[#F9FAFB] py-2 pl-12 pr-4 text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300"
                            aria-label="Search"
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;