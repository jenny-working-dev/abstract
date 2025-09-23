import React, { useState } from "react";
import logo from "../assets/abstract.svg";

import { Bars3Icon } from "@heroicons/react/24/solid";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/24/solid";

function Nav() {
  const [showSearch, setShowSearch] = useState(false);
  const [menu, setMenu] = useState(false);
  return (
    <div>
      {/* destop nav */}
      <nav className="hidden lg:flex h-[6rem] w-full bg-black text-white px-20 py-5 items-center justify-between ">
        <div className="flex gap-2 ">
          <img src={logo} className="h-8 w-8" />
          <h1>
            <span className="font-bold hover:text-gray-300">Abstract </span>|{" "}
            <span className="hover:underline">Help Center</span>
          </h1>
        </div>

        <div className="flex gap-2 ">
          <input
            type="text"
            placeholder="Search"
            className="bg-white text-gray-500 text-xl py-2 px-4 rounded-[.4rem]"
          />
          <button className="border-1 border-white text-xl py-2 px-4 rounded-[.4rem]">
            Submit a request
          </button>
          <button className="bg-[#4C5FD5] py-2 px-4 text-xl rounded-[.4rem]">
            Sign in
          </button>
        </div>
      </nav>

      {/* mobile nav */}
      <nav className="flex lg:hidden w-full h-[6rem] bg-black text-white  justify-between items-center px-4">
        <div className="flex gap-2">
          <img src={logo} alt="" className="h-8 w-8" />
          <h1>Abstract</h1>
          <h1>|</h1>
          <h1>Help Center</h1>
        </div>

        <div className="flex gap-2">
          <MagnifyingGlassIcon
            className="h-6 w-6"
            onClick={() => setShowSearch(true)}
          />

          {menu ? (
            <XMarkIcon
              className="h-6 w-6"
              onClick={() => {
                setMenu(false);
              }}
            />
          ) : (
            <Bars3Icon
              className="h-6 w-6"
              onClick={() => {
                setMenu(true);
              }}
            />
          )}
        </div>
      </nav>

      {/* for onclick menu */}

      {menu && (
        <div className="lg:hidden bg-black text-white flex items-center flex-col border-t-1 border-white gap-2 py-4 fixed top-[6rem] w-full">
          <h2>Submit a request</h2>
          <hr className="border-.5 border-white w-[50%]" />
          <h2>Sign in</h2>
        </div>
      )}

      {/* for onclick search  */}
      {showSearch && (
        <div className="lg:hidden w-full h-[6rem] flex justify-center items-center bg-white p-5 gap-2 fixed top-0">
          <input
            type="text"
            placeholder="Search"
            className="border-1 border-gray w-full py-3 px-3 rounded-[.2rem] "
          />
          <XMarkIcon className="h-6 w-6" onClick={() => setShowSearch(false)} />
        </div>
      )}
    </div>
  );
}

export default Nav;
