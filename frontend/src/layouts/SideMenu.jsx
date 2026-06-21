import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { SIDE_MENU_DATA, VENDOR_MENU_DATA } from "../utils/data";
import { useAuthContext } from "../hooks/useAuthContext";
import { useLogout } from "../hooks/useLogout";
import { LuLogOut } from "react-icons/lu";
import logo from "../assets/logoMangalam.png";

const SideMenu = ({ activeMenu }) => {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const { logout } = useLogout();

  const getUserInitial = () => {
    if (user?.firstName) return user.firstName.charAt(0).toUpperCase();
    if (user?.email) return user.email.charAt(0).toUpperCase();
    return "U";
  };

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col shadow-sm sticky top-0">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-100">
        <img src={logo} alt="Mangalam" className="h-10" />
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {(user?.role === "vendor" ? VENDOR_MENU_DATA : SIDE_MENU_DATA).map((item, index) => {
          if (item.section) {
            return (
              <div key={`section-${index}`} className="pt-4 pb-1 px-4">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">{item.section}</p>
              </div>
            );
          }
          const isActive = activeMenu === item.label;
          return (
            <motion.button
              key={item.id}
              onClick={() => navigate(item.path)}
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.97 }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 relative ${
                isActive
                  ? "text-[#8d5347] bg-[#f0d9d3]"
                  : "text-gray-500 hover:text-[#b06a5d] hover:bg-[#f9efe7]"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-pill"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#b06a5d] rounded-r-full"
                />
              )}
              <item.icon className="text-[17px] flex-shrink-0" />
              <span>{item.label}</span>
            </motion.button>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="px-3 py-4 border-t border-gray-100 space-y-1">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#f9efe7]">
          <div className="w-8 h-8 rounded-full bg-[#b06a5d] flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
            {getUserInitial()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#8d5347] truncate">
              {user?.firstName ? `${user.firstName} ${user.lastName || ""}` : user?.email}
            </p>
            <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
          </div>
        </div>

        <motion.button
          onClick={logout}
          whileHover={{ x: 3 }}
          whileTap={{ scale: 0.97 }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-500 hover:text-red-500 hover:bg-red-50 transition-colors duration-150"
        >
          <LuLogOut className="text-[18px] flex-shrink-0" />
          <span>Log out</span>
        </motion.button>
      </div>
    </div>
  );
};

export default SideMenu;
