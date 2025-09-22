import React from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Body from "./components/Body";
import "./index.css";
import Footer from "./components/Footer";
function App() {
  return (
    <div>
      <Nav />
      <Hero />
      <Body />
      <Footer />
    </div>
  );
}

export default App;
