import { Camera } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-[#0A0F1F]/90 backdrop-blur z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        <div className="flex items-center gap-2">
          <Camera className="text-blue-500" />
          <h1 className="text-2xl font-bold">
            Marble Lens
          </h1>
        </div>

        <div className="hidden md:flex gap-8">
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;