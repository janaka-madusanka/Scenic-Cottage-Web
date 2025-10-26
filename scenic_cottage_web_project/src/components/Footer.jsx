import { FaPhoneAlt } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { FaTiktok, FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="text-center text-green-900 py-10 border-t border-gray-200">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-2">Scenic Cottage</h2>
      <p className="text-gray-600 text-sm mb-6">
        Where nature, comfort, and warm Sri Lankan hospitality meet.
      </p>

      {/* Contact Info */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 text-sm text-green-800">
        <div className="flex items-center gap-2">
          <IoLocationSharp className="text-lg" />
          <span>Sigiriya Road, Inamaluwa, 21124 Sigiriya, Sri Lanka</span>
        </div>
        <div className="flex items-center gap-2">
          <FaPhoneAlt className="text-sm" />
          <span>+9474 055 8858</span>
        </div>
      </div>

      <hr className="border-gray-200 mb-6 w-11/12 mx-auto" />

      {/* Bottom Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between w-11/12 mx-auto text-sm text-gray-600">
        <p>© 2026 Scenic Cottage</p>

        {/* Links */}
        <div className="flex gap-6 mt-2 sm:mt-0">
          <a href="#" className="hover:text-green-700">Home</a>
          <a href="#" className="hover:text-green-700">Booking</a>
          <a href="#" className="hover:text-green-700">Nearby Places</a>
          <a href="#" className="hover:text-green-700">About Us</a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-3 mt-3 sm:mt-0">
          <a href="#" className="p-2 border border-gray-200 rounded-full hover:bg-green-50 transition">
            <FaTiktok className="text-green-700" />
          </a>
          <a href="#" className="p-2 border border-gray-200 rounded-full hover:bg-green-50 transition">
            <FaFacebookF className="text-green-700" />
          </a>
          <a href="#" className="p-2 border border-gray-200 rounded-full hover:bg-green-50 transition">
            <FaInstagram className="text-green-700" />
          </a>
        </div>
      </div>
    </footer>
  );
}
