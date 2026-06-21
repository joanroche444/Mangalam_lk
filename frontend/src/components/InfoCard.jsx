import { motion } from "framer-motion";

const InfoCard = ({ icon, label, value, color }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3, shadow: "xl" }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 flex items-center justify-center text-[22px] text-white ${color} rounded-xl shadow-sm`}>
          {icon}
        </div>
      </div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-800">
        <span className="text-base font-semibold text-gray-400 mr-1">$</span>
        {value}
      </p>
    </motion.div>
  );
};

export default InfoCard;
