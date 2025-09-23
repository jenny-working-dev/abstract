import React from "react";
import one from "../assets/1.png";
import two from "../assets/2.png";
import three from "../assets/3.png";
import four from "../assets/4.png";
import five from "../assets/5.png";
import six from "../assets/6.png";

function Body() {
  return (
    <div>
      <div className="grid lg:grid-cols-2 items-center justify-center py-15 px-30 gap-10 ">
        <div className="flex gap-2 ">
          <img src={one} alt="" className="h-24 w-24" />
          <div>
            <h1 className="mb-3">Using Abstract</h1>
            <p>
              Abstract lets you manage, version, and document your designs in
              one place.
            </p>
            <a href="/" className="text-[#4C5FD5]">
              Learn More →
            </a>
          </div>
        </div>

        <div className="flex gap-2 ">
          <img src={two} alt="" className="h-24 w-24" />
          <div>
            <h1 className="mb-3">Manage your account</h1>
            <p>
              Configure your account settings, such as your email, profile
              details, and password.
            </p>
            <a href="/" className="text-[#4C5FD5]">
              Learn More →
            </a>
          </div>
        </div>

        <div className="flex gap-2 ">
          <img src={three} alt="" className="h-24 w-24" />
          <div>
            <h1 className="mb-3">Manage organizations, teams, and projects</h1>
            <p>
              Use Abstract organizations, teams, and projects to organize your
              people and your work.
            </p>
            <a href="/" className="text-[#4C5FD5]">
              Learn More →
            </a>
          </div>
        </div>

        <div className="flex gap-2 ">
          <img src={four} alt="" className="h-24 w-24" />
          <div>
            <h1 className="mb-3">Manage billing</h1>
            <p>Change subscriptions and payment details.</p>
            <a href="/" className="text-[#4C5FD5]">
              Learn More →
            </a>
          </div>
        </div>

        <div className="flex gap-2 ">
          <img src={five} alt="" className="h-24 w-24" />
          <div>
            <h1 className="mb-3">Authenticate to Abstract</h1>
            <p>
              Set up and configure SSO, SCIM, and Just-in-Time provisioning.
            </p>
            <a href="/" className="text-[#4C5FD5]">
              Learn More →
            </a>
          </div>
        </div>

        <div className="flex gap-2 ">
          <img src={six} alt="" className="h-24 w-24" />
          <div>
            <h1 className="mb-3">Abstract support</h1>
            <p>Get in touch with a human.</p>
            <a href="/" className="text-[#4C5FD5]">
              Learn More →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Body;
