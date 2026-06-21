import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LuSearch, LuMapPin, LuBadgeCheck, LuStar } from "react-icons/lu";
import DashboardLayout from "../layouts/DashboardLayout";
import axiosInstance from "../utils/axiosinstance";
import { API_PATHS } from "../utils/apiPaths";

const SERVICE_CATEGORIES = [
  "All",
  "Photography",
  "Videography",
  "Catering",
  "Florals",
  "Music & DJ",
  "Venue",
  "Decoration",
  "Makeup & Hair",
  "Transportation",
  "Other",
];

const VendorCard = ({ vendor }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
  >
    {/* Portfolio preview */}
    {vendor.portfolioImages?.length > 0 ? (
      <img
        src={vendor.portfolioImages[0]}
        alt={vendor.businessName}
        className="w-full h-40 object-cover"
      />
    ) : (
      <div className="w-full h-40 bg-gradient-to-br from-[#f0d9d3] to-[#f9efe7] flex items-center justify-center">
        <span className="text-5xl font-bold text-[#b06a5d]/30">
          {(vendor.businessName || vendor.firstName || "?").charAt(0)}
        </span>
      </div>
    )}

    <div className="p-5">
      <div className="flex items-start justify-between gap-2 mb-1">
        <div className="min-w-0">
          <p className="text-base font-semibold text-gray-800 truncate">
            {vendor.businessName || `${vendor.firstName} ${vendor.lastName}`}
          </p>
          <p className="text-xs font-medium text-[#b06a5d]">{vendor.serviceCategory || "General"}</p>
        </div>
        {vendor.isVerified && (
          <LuBadgeCheck className="text-emerald-500 text-lg flex-shrink-0 mt-0.5" title="Verified vendor" />
        )}
      </div>

      {vendor.location && (
        <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
          <LuMapPin size={11} />
          <span>{vendor.location}</span>
        </div>
      )}

      {vendor.description && (
        <p className="text-sm text-gray-500 mt-2 line-clamp-2">{vendor.description}</p>
      )}

      {vendor.basePrice && (
        <p className="text-sm font-semibold text-gray-700 mt-3">
          From LKR {vendor.basePrice.toLocaleString()}
        </p>
      )}

      {vendor.services?.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1">
          {vendor.services.slice(0, 3).map((svc) => (
            <span
              key={svc.id}
              className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#f9efe7] text-[#8d5347]"
            >
              {svc.name}
            </span>
          ))}
          {vendor.services.length > 3 && (
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
              +{vendor.services.length - 3} more
            </span>
          )}
        </div>
      )}
    </div>
  </motion.div>
);

const VendorDirectory = () => {
  const [vendors, setVendors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance
      .get(API_PATHS.VENDORS.GET_ALL)
      .then((r) => {
        setVendors(r.data);
        setFiltered(r.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = vendors;
    if (category !== "All") {
      result = result.filter((v) => v.serviceCategory === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (v) =>
          v.businessName?.toLowerCase().includes(q) ||
          v.firstName?.toLowerCase().includes(q) ||
          v.description?.toLowerCase().includes(q) ||
          v.location?.toLowerCase().includes(q)
      );
    }
    setFiltered(result);
  }, [search, category, vendors]);

  return (
    <DashboardLayout activeMenu="Vendors">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-xl font-bold text-gray-800">Vendor Directory</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Find the perfect vendors for your wedding day
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3"
        >
          {/* Search */}
          <div className="relative">
            <LuSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] transition-all"
              placeholder="Search by name, location, or description…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  category === cat
                    ? "bg-[#b06a5d] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-[#f0d9d3] hover:text-[#8d5347]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results count */}
        {!loading && (
          <p className="text-xs text-gray-400 px-1">
            {filtered.length} vendor{filtered.length !== 1 ? "s" : ""} found
          </p>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-white rounded-2xl animate-pulse border border-gray-100 overflow-hidden">
                <div className="w-full h-40 bg-gray-100" />
                <div className="p-5 space-y-2">
                  <div className="h-4 w-3/4 bg-gray-100 rounded" />
                  <div className="h-3 w-1/2 bg-gray-100 rounded" />
                  <div className="h-3 w-full bg-gray-100 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <LuStar className="text-4xl text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">No vendors found matching your filters.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default VendorDirectory;
