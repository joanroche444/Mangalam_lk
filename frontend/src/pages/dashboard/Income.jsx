import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuPlus, LuTrash2, LuDownload, LuWalletMinimal } from "react-icons/lu";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPaths";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuthContext } from "../../hooks/useAuthContext";
import { addThousandsSeparator } from "../../utils/helper";

const ICONS = ["💰", "💵", "💴", "💸", "🏦", "💳", "🏧", "🎁", "🏠", "📈", "💼", "🤝"];

const defaultForm = { icon: "💰", source: "", amount: "", date: "" };

const Income = () => {
  const { user } = useAuthContext();
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(defaultForm);
  const [adding, setAdding] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const fetchIncomes = async () => {
    try {
      const { data } = await axiosInstance.get(API_PATHS.INCOME.GET_ALL_INCOME);
      setIncomes(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncomes();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setAdding(true);
    try {
      await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME, {
        ...form,
        amount: parseFloat(form.amount),
      });
      setForm(defaultForm);
      setShowForm(false);
      fetchIncomes();
    } catch (e) {
      console.error(e);
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));
      setIncomes((prev) => prev.filter((i) => i.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  const handleDownload = async () => {
    try {
      const { data } = await axiosInstance.get(API_PATHS.INCOME.DOWNLOAD_INCOME, { responseType: "blob" });
      const url = URL.createObjectURL(data);
      const a = document.createElement("a");
      a.href = url;
      a.download = "income.xlsx";
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Download failed:", e);
    }
  };

  const total = incomes.reduce((sum, i) => sum + i.amount, 0);

  return (
    <DashboardLayout activeMenu="Income">
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800">Income</h1>
            <p className="text-sm text-gray-400 mt-0.5">Track all your income sources</p>
          </div>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-2 text-sm text-[#b06a5d] border border-[#b06a5d] rounded-xl hover:bg-[#f0d9d3] transition-colors"
            >
              <LuDownload size={15} /> Export
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowForm((v) => !v)}
              className="flex items-center gap-1.5 px-4 py-2 text-sm bg-[#b06a5d] text-white rounded-xl hover:bg-[#8d5347] transition-colors"
            >
              <LuPlus size={15} /> Add Income
            </motion.button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-500 rounded-2xl p-6 text-white shadow-sm"
        >
          <div className="flex items-center gap-2 mb-1">
            <LuWalletMinimal size={18} />
            <span className="text-sm font-medium opacity-90">Total Income</span>
          </div>
          <p className="text-3xl font-bold">${addThousandsSeparator(total)}</p>
          <p className="text-xs opacity-70 mt-1">{incomes.length} {incomes.length === 1 ? "entry" : "entries"}</p>
        </motion.div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <h3 className="text-sm font-semibold text-gray-700 mb-4">New Income Entry</h3>
              <form onSubmit={handleAdd} className="space-y-4">
                <div>
                  <label className="text-xs text-gray-500 mb-2 block">Icon</label>
                  <div className="flex flex-wrap gap-2">
                    {ICONS.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, icon: emoji }))}
                        className={`w-9 h-9 text-lg rounded-lg transition-all ${
                          form.icon === emoji
                            ? "bg-[#f0d9d3] ring-2 ring-[#b06a5d] ring-offset-1"
                            : "bg-gray-50 hover:bg-[#f0d9d3]"
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Source</label>
                    <input
                      type="text"
                      required
                      value={form.source}
                      onChange={(e) => setForm((f) => ({ ...f, source: e.target.value }))}
                      placeholder="e.g. Salary"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Amount</label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      value={form.amount}
                      onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                      placeholder="0.00"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Date</label>
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] transition-all"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => { setShowForm(false); setForm(defaultForm); }}
                    className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button
                    type="submit"
                    disabled={adding}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-xl transition-colors disabled:opacity-60"
                  >
                    {adding ? "Adding…" : "Add Income"}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="p-5 space-y-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-14 bg-gray-50 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : incomes.length === 0 ? (
            <div className="py-16 text-center text-gray-400">
              <p className="text-4xl mb-3">💰</p>
              <p className="font-medium text-[#b06a5d]">No income recorded yet</p>
              <p className="text-sm mt-1">Click "Add Income" to get started</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {incomes.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center justify-between px-5 py-4 hover:bg-gray-50/60 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-xl shrink-0">
                      {item.icon || "💰"}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">{item.source}</p>
                      <p className="text-xs text-gray-400">
                        {new Date(item.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-emerald-600">
                      +${addThousandsSeparator(item.amount)}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded-lg hover:bg-red-50"
                    >
                      <LuTrash2 size={15} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Income;
