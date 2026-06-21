import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { LuBell } from "react-icons/lu";
import SideMenu from "./SideMenu";
import { useAuthContext } from "../hooks/useAuthContext";

const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const { user } = useAuthContext();

  return (
    <>
      <div className="flex items-center justify-between bg-white border-b border-gray-100 py-3 px-6 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden text-gray-500 hover:text-[#b06a5d] transition-colors"
            onClick={() => setOpenSideMenu(!openSideMenu)}
          >
            {openSideMenu ? <HiOutlineX className="text-2xl" /> : <HiOutlineMenu className="text-2xl" />}
          </button>
          <div>
            <h2 className="text-base font-semibold text-gray-800">{activeMenu || "Dashboard"}</h2>
            <p className="text-xs text-gray-400 hidden sm:block">
              {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-xl bg-[#f9efe7] flex items-center justify-center text-[#b06a5d] hover:bg-[#f0d9d3] transition-colors"
          >
            <LuBell className="text-[18px]" />
          </motion.button>
          <div className="w-9 h-9 rounded-xl bg-[#b06a5d] flex items-center justify-center text-white text-sm font-semibold">
            {user?.firstName?.charAt(0) || user?.email?.charAt(0) || "U"}
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {openSideMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 z-40 lg:hidden"
              onClick={() => setOpenSideMenu(false)}
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 z-50 lg:hidden"
            >
              <SideMenu activeMenu={activeMenu} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
