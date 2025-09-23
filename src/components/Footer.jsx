import React from "react";
import logo from "../assets/abstract.svg";

function Footer() {
  return (
    <div className="bg-black w-full text-white flex flex-wrap justify-between px-20 py-15 gap-10 overflow-hidden">
      <div className=" flex flex-col">
        <h1 className="mb-4"> Abstract </h1>
        <a href="/">Start Trial</a>
        <a href="/">Pricing</a>
        <a href="/">Download</a>
      </div>

      <div className="flex flex-col ">
        <h1 className="mb-4"> Resources </h1>
        <a href="/">Blog</a>
        <a href="/">Help Center</a>
        <a href="/">Release Notes</a>
        <a href="/">Status</a>
      </div>

      <div className="flex flex-col ">
        <h1 className="mb-4"> Resources </h1>
        <a href="/">Blog</a>
        <a href="/">Help Center</a>
        <a href="/">Release Notes</a>
        <a href="/">Status</a>
      </div>

      <div className="flex flex-col ">
        <h1 className="mb-4"> Community </h1>
        <a href="/">Twitter</a>
        <a href="/">LinkedIn</a>
        <a href="/">Facebook</a>
        <a href="/">Dribbble</a>
        <a href="/">Podcast</a>
      </div>

      <div className="flex flex-col gap-7">
        <div className="flex flex-col ">
          <h1 className="mb-4"> Company </h1>
          <a href="/">About Us</a>
          <a href="/">Careers</a>
          <a href="/">Legal</a>
          <a href="/">Dribbble</a>
          <a href="/">Podcast</a>
        </div>

        <div>
          <h2>Contact Us</h2>
          <a href="/">info@goabstract.com</a>
        </div>
      </div>

      <div className="flex flex-col justify-end">
        <img src={logo} alt="" className="h-8 w-8" />
        <p>© Copyright 2025</p>
        <p> Abstract Studio Design, Inc. </p>
        <p>All rights reserved</p>
      </div>
    </div>
  );
}

export default Footer;
