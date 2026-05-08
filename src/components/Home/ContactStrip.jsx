import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";


const ContactStrip = () => {
  return (
    <div className="bg-cream/70 py-6 mt-8">
      <div className="max-w-screen-xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-neutral-900 font-semibold">Get in touch</div>

        <div className="text-neutral-700">
          Phone:{" "}
          <a href="tel:+918714066177" className="underline">
            +91 87140 66177
          </a>{" "}
          | Email:{" "}
          <a href="mailto:suthrayoga@gmail.com" className="underline">
            suthrayoga@gmail.com
          </a>
        </div>

        <div className="flex items-center text-neutral-700 gap-3">
          <span>Follow us:</span>
          <a href="#" className="hover:text-blue-600 transition"><FaFacebookF size={18} /></a>
          <a href="#" className="hover:text-black transition"><FaTwitter size={18} /></a>
          <a href="#" className="hover:text-red-600 transition"><FaYoutube size={20} /></a>
        </div>

        {/* ✅ New button (not in navbar) */}
        <div className="flex justify-center my-10">
          <Link
            to="/contactus"
            className="px-6 py-3 rounded-full font-bold bg-brand text-white hover:opacity-90 transition"
          >
            Contact Us
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ContactStrip;
