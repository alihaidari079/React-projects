import React from "react";

const Header = () => {
  return (
    <div className="md:col-span-1 md:flex md:justify-end">
      <nav className="text-right">
        <div>
          <h1 className="font-bold uppercase p-4 border-b border-gray-100 hover:text-gray-500">
            <a href="/">Food Ninja</a>
          </h1>
          
        </div>
        <ul className="text-sm mt-6 p-4 hidden md:block">
          <li className="py-1">
            <a href="#" className="text-gray-900 font-bold border-r-4 border-green-700">
              <span className="pr-2">Home</span>
            </a>
          </li>
          <li className="py-1">
            <a href="#" className="border-r-4 border-white">
              <span className="pr-2">About</span>
            </a>
          </li>
          <li className="py-1">
            <a href="#" className="border-r-4 border-white">
              <span className="pr-2">Contact</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
