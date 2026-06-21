import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { LuPlus, LuTrash2, LuSave } from "react-icons/lu";
import DashboardLayout from "../../layouts/DashboardLayout";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPaths";

const SERVICE_CATEGORIES = [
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

const inputClass =
  "w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] transition-all";

const VendorProfile = () => {
  const [profile, setProfile] = useState({
    businessName: "",
    serviceCategory: "",
    basePrice: "",
    description: "",
    location: "",
    portfolioImages: [],
  });
  const [services, setServices] = useState([]);
  const [newService, setNewService] = useState({ name: "", description: "", price: "", category: "" });
  const [portfolioInput, setPortfolioInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [addingService, setAddingService] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance
      .get(API_PATHS.VENDORS.GET_MY_PROFILE)
      .then((r) => {
        const d = r.data;
        setProfile({
          businessName: d.businessName || "",
          serviceCategory: d.serviceCategory || "",
          basePrice: d.basePrice ?? "",
          description: d.description || "",
          location: d.location || "",
          portfolioImages: d.portfolioImages || [],
        });
        setServices(d.services || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...profile,
        basePrice: profile.basePrice !== "" ? parseFloat(profile.basePrice) : null,
      };
      await axiosInstance.put(API_PATHS.VENDORS.UPDATE_MY_PROFILE, payload);
      toast.success("Profile saved!");
    } catch {
      toast.error("Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleAddPortfolioImage = () => {
    const url = portfolioInput.trim();
    if (!url) return;
    setProfile((p) => ({ ...p, portfolioImages: [...p.portfolioImages, url] }));
    setPortfolioInput("");
  };

  const handleRemovePortfolioImage = (idx) => {
    setProfile((p) => ({ ...p, portfolioImages: p.portfolioImages.filter((_, i) => i !== idx) }));
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    if (!newService.name || !newService.price || !newService.category) {
      toast.error("Name, price, and category are required.");
      return;
    }
    setAddingService(true);
    try {
      const { data } = await axiosInstance.post(API_PATHS.VENDORS.ADD_SERVICE, {
        ...newService,
        price: parseFloat(newService.price),
      });
      setServices((s) => [...s, data]);
      setNewService({ name: "", description: "", price: "", category: "" });
      toast.success("Service added!");
    } catch {
      toast.error("Failed to add service.");
    } finally {
      setAddingService(false);
    }
  };

  const handleDeleteService = async (id) => {
    try {
      await axiosInstance.delete(API_PATHS.VENDORS.DELETE_SERVICE(id));
      setServices((s) => s.filter((svc) => svc.id !== id));
      toast.success("Service removed.");
    } catch {
      toast.error("Failed to delete service.");
    }
  };

  if (loading) {
    return (
      <DashboardLayout activeMenu="My Profile">
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 rounded-full border-4 border-[#e0c9c3] border-t-[#b06a5d] animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeMenu="My Profile">
      <div className="max-w-3xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-xl font-bold text-gray-800">Business Profile</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            This is what couples see when browsing vendors.
          </p>
        </motion.div>

        {/* Profile form */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-5">
            Business Details
          </p>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Business Name</label>
                <input
                  className={inputClass}
                  value={profile.businessName}
                  onChange={(e) => setProfile((p) => ({ ...p, businessName: e.target.value }))}
                  placeholder="e.g. Bloom Florals"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Service Category</label>
                <select
                  className={inputClass}
                  value={profile.serviceCategory}
                  onChange={(e) => setProfile((p) => ({ ...p, serviceCategory: e.target.value }))}
                >
                  <option value="">Select category…</option>
                  {SERVICE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Base Price (LKR)</label>
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={profile.basePrice}
                  onChange={(e) => setProfile((p) => ({ ...p, basePrice: e.target.value }))}
                  placeholder="e.g. 50000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Location</label>
                <input
                  className={inputClass}
                  value={profile.location}
                  onChange={(e) => setProfile((p) => ({ ...p, location: e.target.value }))}
                  placeholder="e.g. Colombo, Sri Lanka"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
              <textarea
                rows={4}
                className={inputClass}
                value={profile.description}
                onChange={(e) => setProfile((p) => ({ ...p, description: e.target.value }))}
                placeholder="Tell couples about your business, style, and experience…"
              />
            </div>

            {/* Portfolio images */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Portfolio Images (URLs)</label>
              <div className="flex gap-2 mb-2">
                <input
                  className={inputClass}
                  value={portfolioInput}
                  onChange={(e) => setPortfolioInput(e.target.value)}
                  placeholder="Paste image URL…"
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddPortfolioImage())}
                />
                <button
                  type="button"
                  onClick={handleAddPortfolioImage}
                  className="px-4 py-2.5 rounded-xl bg-[#b06a5d] text-white text-sm font-medium hover:bg-[#8d5347] transition-colors flex-shrink-0"
                >
                  <LuPlus />
                </button>
              </div>
              {profile.portfolioImages.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {profile.portfolioImages.map((url, i) => (
                    <div key={i} className="relative group w-20 h-20 rounded-xl overflow-hidden border border-gray-100">
                      <img src={url} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemovePortfolioImage(i)}
                        className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                      >
                        <LuTrash2 className="text-white text-sm" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={saving}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="flex items-center gap-2 px-6 py-2.5 bg-[#b06a5d] hover:bg-[#8d5347] text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-60"
            >
              <LuSave />
              {saving ? "Saving…" : "Save Profile"}
            </motion.button>
          </form>
        </motion.div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
        >
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-5">
            Service Packages
          </p>

          {/* Existing services */}
          {services.length > 0 ? (
            <div className="space-y-3 mb-6">
              {services.map((svc) => (
                <div
                  key={svc.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800">{svc.name}</p>
                    <p className="text-xs text-[#b06a5d] font-medium">{svc.category}</p>
                    {svc.description && (
                      <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{svc.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                    <span className="text-sm font-bold text-gray-700">
                      LKR {svc.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => handleDeleteService(svc.id)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <LuTrash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 mb-6">No service packages yet. Add one below.</p>
          )}

          {/* Add service form */}
          <form onSubmit={handleAddService} className="space-y-3 border-t border-gray-100 pt-5">
            <p className="text-sm font-semibold text-gray-600">Add New Service</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                className={inputClass}
                placeholder="Service name *"
                value={newService.name}
                onChange={(e) => setNewService((s) => ({ ...s, name: e.target.value }))}
              />
              <select
                className={inputClass}
                value={newService.category}
                onChange={(e) => setNewService((s) => ({ ...s, category: e.target.value }))}
              >
                <option value="">Category *</option>
                {SERVICE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="number"
                min="0"
                className={inputClass}
                placeholder="Price (LKR) *"
                value={newService.price}
                onChange={(e) => setNewService((s) => ({ ...s, price: e.target.value }))}
              />
              <input
                className={inputClass}
                placeholder="Short description (optional)"
                value={newService.description}
                onChange={(e) => setNewService((s) => ({ ...s, description: e.target.value }))}
              />
            </div>
            <motion.button
              type="submit"
              disabled={addingService}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#7a9b76] hover:bg-[#5e7a5b] text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-60"
            >
              <LuPlus />
              {addingService ? "Adding…" : "Add Service"}
            </motion.button>
          </form>
        </motion.div>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </DashboardLayout>
  );
};

export default VendorProfile;
