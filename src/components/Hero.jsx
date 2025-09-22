import React from "react";
import { ArrowRightIcon } from "@heroicons/react/24/solid";
function Hero() {
  return (
    <div>
      <section className="w-full bg-[#dadbf1] px-10 py-15 flex justify-center items-center">
        <div className="flex flex-col gap-10">
          <h2 className="text-7xl text-center">How can we help?</h2>

          <div className="border-2 rounded-[.3rem] bg-white border-black  px-6 py-3 flex justify-between ">
            <input
              type="text"
              placeholder="Search"
              className="w-full border-none px-2 focus:outline-none"
            />
            <ArrowRightIcon className="h-6 w-6" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;
