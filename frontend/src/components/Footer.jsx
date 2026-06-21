import { Link } from "react-router-dom";
import logo from "../assets/logoMangalam.png";

const Footer = () => {
  return (
    <footer className="bg-[#8d5347] text-white">
      <div className="max-w-screen-xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div>
            <img src={logo} alt="Mangalam" className="h-12 mb-4 brightness-0 invert opacity-90" />
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Everything you need to plan your perfect wedding day, all in one place.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white/90">Platform</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><Link to="/planning" className="hover:text-white transition-colors">Wedding Planning</Link></li>
              <li><Link to="/themes" className="hover:text-white transition-colors">Wedding Themes</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Budget Tracker</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white/90">Company</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>&copy; {new Date().getFullYear()} Mangalam.lk. All rights reserved.</p>
          <p>Made with ♡ for couples</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
