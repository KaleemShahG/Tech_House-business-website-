import { Link } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold text-blue-600 tracking-wide">
          Tech House
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li><Link to="/" className="hover:text-blue-600 transition">Home</Link></li>
          <li><Link to="/about" className="hover:text-blue-600 transition">About</Link></li>
          <li><Link to="/services" className="hover:text-blue-600 transition">Services</Link></li>
          <li><Link to="/projects" className="hover:text-blue-600 transition">Projects</Link></li>
          <li><Link to="/contact" className="hover:text-blue-600 transition">Contact</Link></li>
          <li><Link to="/admin" className="hover:text-blue-600 transition">Admin</Link></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-blue-600 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-white shadow-md flex flex-col items-center gap-6 py-6 text-gray-700 font-medium">
          <li><Link to="/" className="hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/about" className="hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>About</Link></li>
          <li><Link to="/services" className="hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>Services</Link></li>
          <li><Link to="/projects" className="hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>Projects</Link></li>
          <li><Link to="/contact" className="hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>Contact</Link></li>
          <li><Link to="/admin" className="hover:text-blue-600 transition" onClick={() => setIsOpen(false)}>Admin</Link></li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
