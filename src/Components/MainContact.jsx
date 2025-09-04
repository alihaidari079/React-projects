import React from "react";
import img from "../assets/category-1.jpg";
const MainContact = () => {
  return (
    <div className="md:col-span-2">
      <main className="px-16 py-6 bg-gray-100 ">
        <div className="flex justify-center md:justify-end ">
          <a href="#" className="btn text-green-500 md:border-2 border-green-500 hover:bg-green-500 hover:text-white transition ease-out duration-500">
            Log in
          </a>
          <a href="#" className="btn text-green-500 ml-2 md:border-2 border-green-500 hover:bg-green-500 hover:text-white transition ease-out duration-500">
            Sign in
          </a>
        </div>
        <header>
          <h2 className="text-gray-700 text-6xl font-semibold mb-4">Recipes</h2>
          <h3 className="text-2xl font-semibold">For Ninjas</h3>
        </header>
        <div>
          <h4 className="font-bold border-b mt-12 mb-4 pb-2 border-gray-100">Latest Recipies</h4>
          <div className="mt-8 grid lg:grid-cols-3 gap-10">
            <div className="card">
              <img className="w-full h-32 sm:h-48 object-cover"  src={img} alt="img" />
              <div className="m-4">
                <span className="font-bold">5 Bean Chill Stew</span>
                <span className="block text-gray-500 text-sm">Recipe by Haidari</span>
              </div>
              <div className="badge">
                <span>25 mins</span>
              </div>
            </div>
             <div className="card">
              <img className="w-full h-32 sm:h-48 object-cover"  src={img} alt="img" />
              <div className="m-4">
                <span className="font-bold">5 Bean Chill Stew</span>
                <span className="block text-gray-500 text-sm">Recipe by Haidari</span>
              </div>
              <div className="badge">
                <span>25 mins</span>
              </div>
            </div>
             <div className="card">
              <img className="w-full h-32 sm:h-48 object-cover"  src={img} alt="img" />
              <div className="m-4">
                <span className="font-bold">5 Bean Chill Stew</span>
                <span className="block text-gray-500 text-sm">Recipe by Haidari</span>
              </div>
              <div className="badge">
                <span>25 mins</span>
              </div>
            </div>
          </div>
          <h4 className="font-bold mt-12  border-b pb-2 border-gray-200">
            Most Popular
          </h4>
          <div></div>
          <div className=" flex justify-center">
            <div className="btn bg-green-300 mt-5  hover:shadow-inner font-bold text-lg transform hover:scale-125 transition ease-out duration-300 ">Load more</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainContact;
