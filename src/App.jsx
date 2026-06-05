import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
// import Portfolio from "./components/Portfolio.jsx";
import Pricing from "./components/Pricing.jsx";
// import Testimonials from "./components/Testimonials.jsx";
// import Contact from "./components/Contact.jsx";
// import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="bg-[#0A0F1F] text-white">
      <Navbar />
      <Hero />
      <Services />
      {/* <Portfolio /> */}
      <Pricing />
      {/* <Testimonials /> */}
      {/* <Contact /> */}
      {/* <Footer /> */}
    </div>
  );
}

export default App;