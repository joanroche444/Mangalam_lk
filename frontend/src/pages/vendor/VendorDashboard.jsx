import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LuBriefcase, LuStar, LuBadgeCheck, LuTriangleAlert, LuArrowRight } from "react-icons/lu";
import DashboardLayout from "../../layouts/DashboardLayout";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPaths";
import { useAuthContext } from "../../hooks/useAuthContext";

const StatCard = ({ icon, label, value, color }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-xs text-gray-400 uppercase tracking-wide">{label}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

const VendorDashboard = () => {
  const { user } = useAuthContext();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance
      .get(API_PATHS.VENDORS.GET_MY_PROFILE)
      .then((r) => setProfile(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const profileComplete =
    profile?.businessName && profile?.serviceCategory && profile?.description;

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-xl font-bold text-gray-800">
            Welcome, {user?.firstName || "Vendor"}
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">Manage your business profile and services</p>
        </motion.div>

        {/* Profile incomplete banner */}
        {!loading && !profileComplete && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <LuTriangleAlert className="text-amber-500 text-xl flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-amber-800">Complete your profile</p>
                <p className="text-xs text-amber-600">
                  Add your business name, category, and description so couples can find you.
                </p>
              </div>
            </div>
            <Link
              to="/vendor/profile"
              className="flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-900 transition-colors whitespace-nowrap"
            >
              Set up <LuArrowRight />
            </Link>
          </motion.div>
        )}

        {/* Stat cards */}
        {!loading && profile && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <StatCard
                icon={<LuStar />}
                label="Services Listed"
                value={profile.services?.length ?? 0}
                color="bg-[#b06a5d]"
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <StatCard
                icon={<LuBriefcase />}
                label="Category"
                value={profile.serviceCategory || "—"}
                color="bg-[#7a9b76]"
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <StatCard
                icon={<LuBadgeCheck />}
                label="Verified"
                value={profile.isVerified ? "Yes" : "Pending"}
                color={profile.isVerified ? "bg-emerald-500" : "bg-gray-400"}
              />
            </motion.div>
          </div>
        )}

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Quick Actions</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link to="/vendor/profile">
              <motion.div
                whileHover={{ y: -2 }}
                className="p-4 rounded-xl bg-gray-50 hover:bg-[#f9efe7] transition-colors group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-[#b06a5d] text-white flex items-center justify-center mb-3">
                  <LuBriefcase size={15} />
                </div>
                <p className="text-sm font-semibold text-gray-700 group-hover:text-[#b06a5d] transition-colors">
                  Edit Business Profile
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Update your description, location, and portfolio images
                </p>
              </motion.div>
            </Link>
            <Link to="/vendor/services">
              <motion.div
                whileHover={{ y: -2 }}
                className="p-4 rounded-xl bg-gray-50 hover:bg-[#f9efe7] transition-colors group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-[#7a9b76] text-white flex items-center justify-center mb-3">
                  <LuStar size={15} />
                </div>
                <p className="text-sm font-semibold text-gray-700 group-hover:text-[#b06a5d] transition-colors">
                  Manage Services
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  Add or remove your service packages and pricing
                </p>
              </motion.div>
            </Link>
          </div>
        </motion.div>

        {/* Profile preview */}
        {!loading && profile?.businessName && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
              Your Public Listing
            </p>
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#f0d9d3] flex items-center justify-center text-[#b06a5d] text-2xl font-bold flex-shrink-0">
                {profile.businessName.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-base font-semibold text-gray-800">{profile.businessName}</p>
                <p className="text-xs text-[#b06a5d] font-medium mt-0.5">{profile.serviceCategory}</p>
                {profile.location && (
                  <p className="text-xs text-gray-400 mt-0.5">{profile.location}</p>
                )}
                {profile.description && (
                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">{profile.description}</p>
                )}
                {profile.basePrice && (
                  <p className="text-sm font-semibold text-gray-700 mt-2">
                    From ${profile.basePrice.toLocaleString()}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default VendorDashboard;
