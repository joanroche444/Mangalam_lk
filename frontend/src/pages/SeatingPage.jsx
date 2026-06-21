import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuChevronLeft, LuLayoutGrid } from "react-icons/lu";
import axiosInstance from "../utils/axiosinstance";
import DashboardLayout from "../layouts/DashboardLayout";
import SeatingChart from "../components/SeatingChart";

const SeatingPage = () => {
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance.get("/api/projects")
      .then(({ data }) => setProjects(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout activeMenu="Seating">
      <AnimatePresence mode="wait">
        {!selected ? (
          <motion.div key="picker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="max-w-3xl mx-auto space-y-5">
            <div>
              <h1 className="text-xl font-bold text-gray-800">Seating Chart</h1>
              <p className="text-sm text-gray-400 mt-0.5">Select a project to arrange its seating</p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[0, 1].map((i) => <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />)}
              </div>
            ) : projects.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                <p className="text-4xl mb-3">🪑</p>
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
                        <LuLayoutGrid size={18} />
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
          <motion.div key="chart" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center gap-2 mb-5">
              <button
                onClick={() => setSelected(null)}
                className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
              >
                <LuChevronLeft size={18} />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-800">{selected.name}</h1>
                <p className="text-sm text-gray-400">Seating Chart</p>
              </div>
            </div>
            <SeatingChart projectId={selected._id} />
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
};

export default SeatingPage;
