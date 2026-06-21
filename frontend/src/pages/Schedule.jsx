import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuChevronLeft, LuCalendarCheck2, LuPlus, LuTrash2, LuSave, LuDownload } from "react-icons/lu";
import { jsPDF } from "jspdf";
import axiosInstance from "../utils/axiosinstance";
import DashboardLayout from "../layouts/DashboardLayout";

const MAX = 20;

const Schedule = () => {
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);
  const [itinerary, setItinerary] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);

  useEffect(() => {
    axiosInstance.get("/api/projects")
      .then(({ data }) => setProjects(data))
      .finally(() => setLoadingProjects(false));
  }, []);

  useEffect(() => {
    if (selected) fetchSchedules();
  }, [selected]);

  const fetchSchedules = async () => {
    try {
      const { data } = await axiosInstance.get(`/api/schedules/${selected._id}`);
      setItinerary(Array.isArray(data) ? data : []);
    } catch {
      setItinerary([]);
    }
  };

  const handleAdd = () => {
    if (itinerary.length >= MAX) return alert("Max 20 schedule items allowed.");
    setItinerary([...itinerary, { time: "", event: "", duration: "", _new: true }]);
  };

  const handleChange = (index, field, value) => {
    const updated = [...itinerary];
    updated[index] = { ...updated[index], [field]: value };
    setItinerary(updated);
  };

  const handleSave = async (index) => {
    const item = itinerary[index];
    if (!item.time || !item.event || !item.duration) return alert("Fill in all fields before saving.");
    if (item._id) return;
    await axiosInstance.post("/api/schedules", { ...item, projectId: selected._id });
    fetchSchedules();
  };

  const handleDelete = async (index) => {
    const item = itinerary[index];
    if (item._id) {
      await axiosInstance.delete(`/api/schedules/${item._id}`);
    }
    setItinerary(itinerary.filter((_, i) => i !== index));
  };

  const exportPDF = () => {
    if (!itinerary.length) return alert("No schedule items to export.");
    const doc = new jsPDF();
    doc.text(`Wedding Schedule — ${selected.name}`, 10, 10);
    itinerary.forEach((item, i) => {
      doc.text(`${i + 1}. ${item.time} — ${item.event} (${item.duration})`, 10, 22 + i * 10);
    });
    doc.save("wedding-schedule.pdf");
  };

  return (
    <DashboardLayout activeMenu="Schedule">
      <div className="max-w-3xl mx-auto space-y-5">

        <AnimatePresence mode="wait">
          {!selected ? (
            <motion.div key="picker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
              <div>
                <h1 className="text-xl font-bold text-gray-800">Wedding Schedule</h1>
                <p className="text-sm text-gray-400 mt-0.5">Select a project to plan its schedule</p>
              </div>

              {loadingProjects ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[0, 1].map((i) => <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />)}
                </div>
              ) : projects.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                  <p className="text-4xl mb-3">📅</p>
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
                          <LuCalendarCheck2 size={18} />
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

            <motion.div key="schedule" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setSelected(null); setItinerary([]); }}
                    className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
                  >
                    <LuChevronLeft size={18} />
                  </button>
                  <div>
                    <h1 className="text-xl font-bold text-gray-800">{selected.name}</h1>
                    <p className="text-sm text-gray-400">Wedding Schedule</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={exportPDF}
                    className="flex items-center gap-1.5 px-3 py-2 text-sm text-[#b06a5d] border border-[#b06a5d] rounded-xl hover:bg-[#f0d9d3] transition-colors">
                    <LuDownload size={15} /> Export PDF
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={handleAdd}
                    className="flex items-center gap-1.5 px-4 py-2 text-sm bg-[#b06a5d] text-white rounded-xl hover:bg-[#8d5347] transition-colors">
                    <LuPlus size={15} /> Add Item
                  </motion.button>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-[#b06a5d] rounded-2xl p-5 text-white flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <LuCalendarCheck2 size={18} />
                </div>
                <div>
                  <p className="text-sm opacity-80">Schedule Items</p>
                  <p className="text-3xl font-bold leading-none mt-0.5">{itinerary.filter(i => i._id).length}</p>
                </div>
                <p className="ml-auto text-xs opacity-60">{itinerary.filter(i => !i._id && !i._new || i._new).length > 0 ? `${itinerary.filter(i => i._new).length} unsaved` : "All saved"}</p>
              </div>

              {/* Column headers */}
              {itinerary.length > 0 && (
                <div className="grid grid-cols-[1fr_2fr_1fr_80px] gap-2 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  <span>Time</span><span>Event</span><span>Duration</span><span />
                </div>
              )}

              {/* Schedule rows */}
              <div className="space-y-2">
                <AnimatePresence>
                  {itinerary.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className={`grid grid-cols-[1fr_2fr_1fr_80px] gap-2 items-center p-3 rounded-xl border transition-colors ${
                        item._id ? "bg-white border-gray-100 shadow-sm" : "bg-[#f9efe7] border-[#e0c9c3]"
                      }`}
                    >
                      <input
                        type="text"
                        placeholder="e.g. 10:00 AM"
                        value={item.time}
                        disabled={!!item._id}
                        onChange={(e) => handleChange(i, "time", e.target.value)}
                        className="text-sm px-2 py-1.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] disabled:bg-transparent disabled:border-transparent disabled:text-gray-700 transition-all"
                      />
                      <input
                        type="text"
                        placeholder="e.g. Ceremony"
                        value={item.event}
                        disabled={!!item._id}
                        onChange={(e) => handleChange(i, "event", e.target.value)}
                        className="text-sm px-2 py-1.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] disabled:bg-transparent disabled:border-transparent disabled:text-gray-700 transition-all"
                      />
                      <input
                        type="text"
                        placeholder="e.g. 1 hour"
                        value={item.duration}
                        disabled={!!item._id}
                        onChange={(e) => handleChange(i, "duration", e.target.value)}
                        className="text-sm px-2 py-1.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] disabled:bg-transparent disabled:border-transparent disabled:text-gray-700 transition-all"
                      />
                      <div className="flex gap-1 justify-end">
                        {!item._id && (
                          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                            onClick={() => handleSave(i)}
                            className="p-1.5 text-[#b06a5d] hover:bg-[#f0d9d3] rounded-lg transition-colors">
                            <LuSave size={15} />
                          </motion.button>
                        )}
                        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                          onClick={() => handleDelete(i)}
                          className="p-1.5 text-gray-300 hover:text-red-400 hover:bg-red-50 rounded-lg transition-colors">
                          <LuTrash2 size={15} />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {itinerary.length === 0 && (
                  <div className="bg-white rounded-2xl py-16 text-center border border-gray-100 shadow-sm text-gray-400">
                    <p className="text-4xl mb-3">🗓️</p>
                    <p className="font-medium text-[#b06a5d]">No schedule items yet</p>
                    <p className="text-sm mt-1">Click "Add Item" to build your day timeline</p>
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

export default Schedule;
