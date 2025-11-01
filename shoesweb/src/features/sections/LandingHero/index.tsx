import React from "react";
import { ArrowRight } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <>
      <section className="relative flex items-center justify-between px-16 py-[280px] overflow-hidden">
        <img
          src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/6891dcf26e965d2e8a4c0fef_hero-image.jpg"
          alt="background shoes"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="z-10 max-w-xl text-white ml-[300px] -mt-80">
          <h1 className="text-[100px] font-bold leading-tight">
            Explore <br /> Premium <br /> Shoes
          </h1>
          <div className="mt-8 flex gap-4">
            <button className="bg-white font-semibold text-gray-900 px-4 py-2.5 rounded-xl hover:bg-gray-100 transition flex items-center gap-1">
              Shop Now <ArrowRight className="w-4 h-4" />
            </button>
            <button className="bg-transparent font-semibold border border-white px-4 py-2.5 rounded-xl hover:bg-white hover:text-gray-900 transition flex items-center gap-1">
              Categories <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative z-10 translate-y-[-230px] mr-[290px]">
          <div className="bg-white p-1.5 pb-4 shadow-lg">
            <img
              src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/6891ed3ee3d93ad17e2c0430_hero-product.jpg"
              alt="White sneakers"
              className="h-[260px] w-[250px] object-contain -mt-2.5"
            />
            
            <h2 className="text-[15px] font-semibold text-center text-gray-900 flex items-center justify-center gap-1">
              Explore new arrivals <ArrowRight className="w-4 h-4" />
            </h2>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-6 text-left">
          <div className="space-y-3">
            <div className="flex justify-start">
              <img
                src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/6892144f750bf17c33b635e7_recycling-reproducing-svgrepo-com%201.svg"
                alt="Sustainable Materials"
                className="w-12 h-12"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              Sustainable Materials
            </h3>
            <p className="text-sm text-gray-600">
              We believe great style shouldn't come at the planet's expense.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-start">
              <img
                src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/689214509e45233c0eac2f63_warranty-svgrepo-com%201.svg"
                alt="Warranty Included"
                className="w-12 h-12"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              Warranty Included
            </h3>
            <p className="text-sm text-gray-600">
              Every pair comes with a hassle-free 6-month warranty.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-start">
              <img
                src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/68921450b524ed88c4868689_delivery-fast-svgrepo.svg"
                alt="Delivery & Shipping"
                className="w-12 h-12"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              Delivery & Shipping
            </h3>
            <p className="text-sm text-gray-600">
              Your shoes will be despatched within 1–2 business days.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-start">
              <img
                src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/6892144f566712d4d864a312_eco-friendly-svgrepo-com%201.svg"
                alt="Eco-Friendly Fabrics"
                className="w-12 h-12"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">
              Eco-Friendly Fabrics
            </h3>
            <p className="text-sm text-gray-600">
              Crafted with sustainability in mind, our shoes feature eco-friendly fabrics.
            </p>
          </div>

        </div>
      </section>

      <section className="w-full bg-white py-16 -mt-10">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative rounded-xl overflow-hidden h-78">
              <img
                src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/689f6dcb52275b4d9821578c_Explore-Left_frame.png"
                alt="Formal Shoes"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 font-bold bg-white text-gray-900 text-xs  px-4 py-2.5 rounded-lg">
                20% OFF
              </div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-3xl font-semibold leading-tight">
                  Explore All <br /> Formal Shoes
                </h3>
                <button className="mt-3 flex bg-white text-gray-900 text-[14px] font-semibold px-4 py-2.5 rounded-md hover:bg-gray-100 transition">
                  Shop Now <ArrowRight className="w-4 h-4 mt-0.5 ml-1" />
                </button>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden h-78">
              <img
                src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/689f6dcb3e0d08d8984287ad_Explore-Right-Frame.png"
                alt="Running Shoes"
                className="absolute inset-0 w-full h-full object-cover"
              />
              

              <div className="absolute top-4 left-4 bg-white text-gray-900 text-xs font-bold px-4 py-2.5 rounded-lg">
                25% OFF
              </div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-3xl font-semibold leading-tight">
                  Grab The Latest <br /> Running Shoes
                </h3>
                <button className="mt-3 flex bg-white text-gray-900 text-[14px] font-semibold px-4 py-[11px] rounded-md hover:bg-gray-100 transition">
                  Shop Now  <ArrowRight className="w-4 h-4 mt-0.5 ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;