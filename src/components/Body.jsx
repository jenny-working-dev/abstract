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
      <div>
        <div>
          <img src={one} alt="" className="h-24 w-24" />
          <h1>Using Abstract</h1>
          <p>
            Abstract lets you manage, version, and document your designs in one
            place.
          </p>
          <p>Learn More →</p>
        </div>

        <img src={two} alt="" className="h-24 w-24" />
        <img src={three} alt="" className="h-24 w-24" />
        <img src={four} alt="" className="h-24 w-24" />
        <img src={five} alt="" className="h-24 w-24" />
        <img src={six} alt="" className="h-24 w-24" />
      </div>
    </div>
  );
}

export default Body;
