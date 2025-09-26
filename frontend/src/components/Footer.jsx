import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5 border-b border-gray-700 pb-10">
          {/* Logo & Slogan */}
          <div>
            <h2 className="text-2xl font-bold text-white">LOGO</h2>
            <p className="mt-2 text-sm tracking-wide text-gray-400">
              SLOGAN COMPANY
            </p>
          </div>

          {/* Links Section */}
          <div>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white">Weebly Themes</a></li>
              <li><a href="#" className="hover:text-white">Pre-Sale FAQs</a></li>
              <li><a href="#" className="hover:text-white">Submit a Ticket</a></li>
            </ul>
          </div>

          <div>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white">Services</a></li>
              <li><a href="#" className="hover:text-white">Theme Tweak</a></li>
            </ul>
          </div>

          <div>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white">Showcase</a></li>
              <li><a href="#" className="hover:text-white">WidgetKit</a></li>
              <li><a href="#" className="hover:text-white">Support</a></li>
            </ul>
          </div>

          <div>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">Affiliates</a></li>
              <li><a href="#" className="hover:text-white">Resources</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 flex flex-col items-center">
          {/* Social Icons */}
          <div className="flex space-x-5 mb-4">
            <a href="https://web.facebook.com/kaleem.shah.7359" className="p-2 bg-gray-800 rounded-full hover:bg-blue-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-blue-400 transition">
              <FaTwitter />
            </a>
            <a href="https://www.instagram.com/kaleem_shah_x/" className="p-2 bg-gray-800 rounded-full hover:bg-pink-500 transition">
              <FaInstagram />
            </a>
            <a href="https://www.linkedin.com/in/syedkaleemshah/" className="p-2 bg-gray-800 rounded-full hover:bg-blue-700 transition">
              <FaLinkedinIn />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-sm text-center">
            © Copyright. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
