import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPaths";
import DashboardLayout from "../../layouts/DashboardLayout";
import InfoCard from "../../components/InfoCard";
import { LuHandCoins, LuWalletMinimal, LuScale, LuCalendarDays, LuUsers, LuCalendarCheck2, LuLayoutGrid } from "react-icons/lu";
import { addThousandsSeparator } from "../../utils/helper";

const JOURNEY_STEPS = [
  { step: 1, title: "Create Your Project", desc: "Set up your wedding details, date & venue", path: "/planning", icon: LuCalendarDays, color: "bg-[#b06a5d]" },
  { step: 2, title: "Add Your Guests", desc: "Build your guest list and manage RSVPs", path: "/guests", icon: LuUsers, color: "bg-[#c49a6c]" },
  { step: 3, title: "Plan the Schedule", desc: "Create a timeline for your big day", path: "/schedule", icon: LuCalendarCheck2, color: "bg-[#7a9b76]" },
  { step: 4, title: "Track Your Budget", desc: "Log income and expenses to stay on budget", path: "/income", icon: LuScale, color: "bg-[#9b7b8f]" },
];

const SkeletonCard = () => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse">
    <div className="w-12 h-12 rounded-xl bg-gray-100 mb-4" />
    <div className="h-3 w-20 bg-gray-100 rounded mb-2" />
    <div className="h-7 w-28 bg-gray-100 rounded" />
  </div>
);

const TransactionRow = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.05 }}
    className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0"
  >
    <div className="flex items-center gap-3">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-white text-sm ${
        item.type === "income" ? "bg-emerald-500" : "bg-red-400"
      }`}>
        {item.type === "income" ? <LuWalletMinimal /> : <LuHandCoins />}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-700">{item.source || item.category}</p>
        <p className="text-xs text-gray-400">
          {new Date(item.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
        </p>
      </div>
    </div>
    <span className={`text-sm font-semibold ${item.type === "income" ? "text-emerald-600" : "text-red-500"}`}>
      {item.type === "income" ? "+" : "-"}${addThousandsSeparator(item.amount)}
    </span>
  </motion.div>
);

const HomeNew = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDashboardData = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.DASHBOARD.GET_DATA);
      if (response.data) setDashboardData(response.data);
    } catch (error) {
      console.error("Something went wrong. Please try again.", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const cards = [
    {
      icon: <LuScale />,
      label: "Total Balance",
      value: addThousandsSeparator(dashboardData?.totalBalance || 0),
      color: "bg-[#b06a5d]",
    },
    {
      icon: <LuWalletMinimal />,
      label: "Total Income",
      value: addThousandsSeparator(dashboardData?.totalIncome || 0),
      color: "bg-emerald-500",
    },
    {
      icon: <LuHandCoins />,
      label: "Total Expenses",
      value: addThousandsSeparator(dashboardData?.totalExpenses || 0),
      color: "bg-red-400",
    },
  ];

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-sm text-gray-400 mt-0.5">Your wedding planning hub</p>
        </motion.div>

        {/* Getting Started */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Your Wedding Journey</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {JOURNEY_STEPS.map((s, i) => (
              <Link key={i} to={s.path}>
                <motion.div
                  whileHover={{ y: -2 }}
                  className="p-4 rounded-xl bg-gray-50 hover:bg-[#f9efe7] transition-colors group cursor-pointer"
                >
                  <div className={`w-8 h-8 rounded-xl ${s.color} text-white flex items-center justify-center mb-3`}>
                    <s.icon size={15} />
                  </div>
                  <p className="text-xs font-semibold text-gray-400 mb-1">Step {s.step}</p>
                  <p className="text-sm font-semibold text-gray-700 group-hover:text-[#b06a5d] transition-colors leading-tight">{s.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5 leading-tight">{s.desc}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {loading
            ? [0, 1, 2].map((i) => <SkeletonCard key={i} />)
            : cards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <InfoCard {...card} />
                </motion.div>
              ))}
        </div>

        {/* Summary row */}
        {!loading && dashboardData && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">Last 30 Days — Income</h3>
              <p className="text-3xl font-bold text-emerald-600">
                ${addThousandsSeparator(dashboardData.last30DaysIncome?.total || 0)}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {dashboardData.last30DaysIncome?.transactions?.length || 0} transactions
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">Last 30 Days — Expenses</h3>
              <p className="text-3xl font-bold text-red-500">
                ${addThousandsSeparator(dashboardData.last30DaysExpenses?.total || 0)}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {dashboardData.last30DaysExpenses?.transactions?.length || 0} transactions
              </p>
            </motion.div>
          </div>
        )}

        {/* Recent transactions */}
        {!loading && dashboardData?.recentTransactions?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Recent Transactions</h3>
            {dashboardData.recentTransactions.slice(0, 8).map((item, i) => (
              <TransactionRow key={item._id || i} item={item} index={i} />
            ))}
          </motion.div>
        )}

        {!loading && !dashboardData && (
          <div className="text-center py-16 text-gray-400">No financial data yet.</div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default HomeNew;
