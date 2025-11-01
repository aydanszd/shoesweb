import {
    Facebook,
    Instagram,
    Linkedin,
    Twitter,
    Youtube,
} from "lucide-react";

const Footer = () => {
    return (
        <footer className=" text-gray-700 border-t border-gray-200 mt-[30px]">
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 ">
                <div>
                    <h3 className="text-sm font-semibold mb-4 uppercase">Navigation</h3>
                    <ul className="space-y-5 text-sm">
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Categories</li>
                        <li>Shop</li>
                        <li>Articles</li>
                        <li>Contact</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-semibold mb-4 uppercase">Categories</h3>
                    <ul className="space-y-5 text-sm">
                        <li>Sneakers</li>
                        <li>Boots</li>
                        <li>Formal</li>
                        <li>Running</li>
                        <li>Oxford</li>
                        <li>Sports Shoe</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-semibold mb-4 uppercase">Utility Pages</h3>
                    <ul className="space-y-5 text-sm">
                        <li>Style Guide</li>
                        <li>Licences</li>
                        <li>Changelog</li>
                        <li>Password Protected</li>
                        <li>404 page</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-semibold mb-4 uppercase">Our Locations</h3>
                    <div className="space-y-4 text-sm">
                        <div>
                            <p className="font-medium">NJ Store Location</p>
                            <p>56757 Dream Avenue, Garden City, 234564 New Jersey, USA</p>
                            <p className="mt-1">snikei@gmail.com</p>
                            <p>(345) 123 456 5368</p>
                        </div>
                        <div>
                            <p className="font-medium">NY Store Location</p>
                            <p>12273 Dream Avenue, Bronx, 123456 New York, USA</p>
                            <p className="mt-1">snikei@gmail.com</p>
                            <p>(313) 123 456 8888</p>
                        </div>

                        <div className="flex items-center gap-4 mt-4">
                            <Facebook className="w-5 h-5 hover:text-black cursor-pointer" />
                            <Instagram className="w-5 h-5 hover:text-black cursor-pointer" />
                            <Linkedin className="w-5 h-5 hover:text-black cursor-pointer" />
                            <Twitter className="w-5 h-5 hover:text-black cursor-pointer" />
                            <Youtube className="w-5 h-5 hover:text-black cursor-pointer" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between px-6 gap-2">
                    <p>
                        Design by <span className="underline cursor-pointer">Meta Flow</span>{" "}
                        | Powered by <span className="underline cursor-pointer">Webflow</span>
                    </p>
                    <p>Copyright ©Snikei. All Rights Reserved</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-black">Privacy Policy</a>
                        <a href="#" className="hover:text-black">Terms and Conditions</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
export default Footer;
