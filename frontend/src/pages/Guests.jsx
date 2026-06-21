import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuChevronLeft, LuUsers, LuTrash2, LuDownload, LuPlus } from "react-icons/lu";
import { jsPDF } from "jspdf";
import axiosInstance from "../utils/axiosinstance";
import DashboardLayout from "../layouts/DashboardLayout";

const CATEGORIES = ["Family", "VIP", "Friends", "Other"];
const defaultForm = { name: "", category: "Family", contact: "", email: "" };

const Guests = () => {
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);
  const [guests, setGuests] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [loadingProjects, setLoadingProjects] = useState(true);

  useEffect(() => {
    axiosInstance.get("/api/projects")
      .then(({ data }) => setProjects(data))
      .finally(() => setLoadingProjects(false));
  }, []);

  useEffect(() => {
    if (selected) fetchGuests();
  }, [selected]);

  const fetchGuests = async () => {
    const { data } = await axiosInstance.get(`/api/guests/${selected._id}`);
    setGuests(data);
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.contact.trim()) e.contact = "Contact is required";
    else if (!/^\d{10}$/.test(form.contact)) e.contact = "Must be 10 digits";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    await axiosInstance.post("/api/guests", { ...form, projectId: selected._id });
    setForm(defaultForm);
    setErrors({});
    setShowForm(false);
    fetchGuests();
  };

  const handleDelete = async (id) => {
    await axiosInstance.delete(`/api/guests/${id}`);
    setGuests((g) => g.filter((x) => x._id !== id));
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text(`Guest List — ${selected.name}`, 10, 10);
    guests.forEach((g, i) => {
      doc.text(`${i + 1}. ${g.name} (${g.category}) — ${g.contact}, ${g.email}`, 10, 22 + i * 10);
    });
    doc.save("guest-list.pdf");
  };

  const categoryColors = { Family: "bg-blue-50 text-blue-600", VIP: "bg-amber-50 text-amber-600", Friends: "bg-emerald-50 text-emerald-600", Other: "bg-gray-100 text-gray-500" };

  return (
    <DashboardLayout activeMenu="Guests">
      <div className="max-w-3xl mx-auto space-y-5">

        {/* Project picker */}
        <AnimatePresence mode="wait">
          {!selected ? (
            <motion.div key="picker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-gray-800">Guest List</h1>
                <p className="text-sm text-gray-400 mt-0.5">Select a project to manage its guests</p>
              </div>

              {loadingProjects ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[0, 1].map((i) => <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />)}
                </div>
              ) : projects.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                  <p className="text-4xl mb-3">📋</p>
                  <p className="font-medium text-[#b06a5d]">No projects yet</p>
                  <p className="text-sm text-gray-400 mt-1">Create a wedding project first</p>
                  <a href="/planning" className="inline-block mt-4 px-5 py-2 bg-[#b06a5d] text-white text-sm rounded-xl hover:bg-[#8d5347] transition-colors">
                    Go to My Projects
                  </a>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {projects.map((p, i) => (
                    <motion.button
                      key={p._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelected(p)}
                      className="text-left bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#e0c9c3] transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#f0d9d3] flex items-center justify-center text-[#b06a5d] shrink-0">
                          <LuUsers size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-800 group-hover:text-[#b06a5d] transition-colors truncate">{p.name}</p>
                          {p.date && (
                            <p className="text-xs text-gray-400 mt-0.5">
                              {new Date(p.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>

          ) : (

            /* Guest management */
            <motion.div key="management" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setSelected(null); setGuests([]); setShowForm(false); }}
                    className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
                  >
                    <LuChevronLeft size={18} />
                  </button>
                  <div>
                    <h1 className="text-xl font-bold text-gray-800">{selected.name}</h1>
                    <p className="text-sm text-gray-400">Guest List</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={exportPDF}
                    className="flex items-center gap-1.5 px-3 py-2 text-sm text-[#b06a5d] border border-[#b06a5d] rounded-xl hover:bg-[#f0d9d3] transition-colors">
                    <LuDownload size={15} /> Export PDF
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={() => setShowForm((v) => !v)}
                    className="flex items-center gap-1.5 px-4 py-2 text-sm bg-[#b06a5d] text-white rounded-xl hover:bg-[#8d5347] transition-colors">
                    <LuPlus size={15} /> Add Guest
                  </motion.button>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-[#b06a5d] rounded-2xl p-5 text-white flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <LuUsers size={18} />
                </div>
                <div>
                  <p className="text-sm opacity-80">Total Guests</p>
                  <p className="text-3xl font-bold leading-none mt-0.5">{guests.length}</p>
                </div>
                <div className="ml-auto flex gap-3 text-xs opacity-80">
                  {CATEGORIES.map((cat) => (
                    <div key={cat} className="text-center">
                      <p className="font-bold text-base text-white">{guests.filter((g) => g.category === cat).length}</p>
                      <p>{cat}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add form */}
              <AnimatePresence>
                {showForm && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-700 mb-4">New Guest</h3>
                    <form onSubmit={handleAdd} className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <input type="text" placeholder="Full Name" value={form.name}
                            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                            className={`w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] transition-all ${errors.name ? "border-red-400" : "border-gray-200"}`} />
                          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                        </div>
                        <div>
                          <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] transition-all">
                            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                          </select>
                        </div>
                        <div>
                          <input type="text" placeholder="Contact (10 digits)" value={form.contact}
                            onChange={(e) => setForm((f) => ({ ...f, contact: e.target.value }))}
                            className={`w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] transition-all ${errors.contact ? "border-red-400" : "border-gray-200"}`} />
                          {errors.contact && <p className="text-xs text-red-500 mt-1">{errors.contact}</p>}
                        </div>
                        <div>
                          <input type="email" placeholder="Email" value={form.email}
                            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                            className={`w-full border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] transition-all ${errors.email ? "border-red-400" : "border-gray-200"}`} />
                          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => { setShowForm(false); setForm(defaultForm); setErrors({}); }}
                          className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors">Cancel</button>
                        <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                          className="px-5 py-2 bg-[#b06a5d] text-white text-sm font-medium rounded-xl hover:bg-[#8d5347] transition-colors">
                          Add Guest
                        </motion.button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* List */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {guests.length === 0 ? (
                  <div className="py-16 text-center text-gray-400">
                    <p className="text-4xl mb-3">👥</p>
                    <p className="font-medium text-[#b06a5d]">No guests yet</p>
                    <p className="text-sm mt-1">Click "Add Guest" to get started</p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-50">
                    {guests.map((guest, i) => (
                      <motion.div key={guest._id}
                        initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                        className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50/60 transition-colors group">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-[#f0d9d3] flex items-center justify-center text-[#b06a5d] font-semibold text-sm shrink-0">
                            {guest.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-700">{guest.name}</p>
                            <p className="text-xs text-gray-400">{guest.email} · {guest.contact}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[guest.category] || "bg-gray-100 text-gray-500"}`}>
                            {guest.category}
                          </span>
                          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                            onClick={() => handleDelete(guest._id)}
                            className="p-1.5 text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded-lg hover:bg-red-50">
                            <LuTrash2 size={14} />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
};

export default Guests;
