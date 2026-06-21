import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Card from "../components/Card";
import Button from "../components/Button";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WeddingSlider from "../components/ImageSlider";
import axiosInstance from "../utils/axiosinstance";

const themes = [
  {
    id: 1,
    name: "Classic & Elegant",
    description: "Timeless sophistication with grand venues and refined decor.",
    image: "/classic2.avif",
    route: "/themes/classic",
  },
  {
    id: 2,
    name: "Rustic & Bohemian",
    description: "Nature-inspired, intimate weddings with earthy tones.",
    image: "/rustic1.jpg",
    route: "/themes/rustic",
  },
  {
    id: 3,
    name: "Destination & Beach Wedding",
    description: "Relaxed tropical weddings with ocean views and sunset ceremonies.",
    image: "/beach1.jpg",
    route: "/themes/destination",
  },
];

export default function WeddingDashboard() {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  const fetchProjects = async () => {
    const { data } = await axiosInstance.get("/api/projects");
    setProjects(data);
  };

  const deleteProject = async (id) => {
    await axiosInstance.delete(`/api/projects/${id}`);
    fetchProjects();
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleEdit = (id) => {
    navigate("/create-wedding-project", { state: { projectId: id } });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      deleteProject(id);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <div className="w-full">
        <WeddingSlider />

        <div className="max-w-7xl mx-auto px-6 py-10">
          <motion.h1
            className="text-4xl font-bold mb-10 text-center text-[#b06a5d]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Wedding Planning Dashboard
          </motion.h1>

          {/* Wedding Themes Section */}
          <motion.div
            className="mb-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold mb-2 text-[#8d5347]">Wedding Themes</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm">
              Discover various wedding themes that reflect your style! Whether you prefer a classic and elegant setting or a relaxed beach ceremony, we have the perfect options for your big day.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          >
            {themes.map((theme) => (
              <motion.div
                key={theme.id}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300"
              >
                <div className="overflow-hidden h-52">
                  <img
                    src={theme.image}
                    alt={theme.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-center text-[#8d5347] mb-1">{theme.name}</h3>
                  <p className="text-gray-500 text-center text-sm mb-4">{theme.description}</p>
                  <div className="flex justify-center">
                    <Link to={`/themes/${theme.id}`}>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="text-[#b06a5d] border border-[#b06a5d] px-5 py-2 rounded-xl text-sm font-semibold hover:bg-[#f0d9d3] transition-colors"
                      >
                        Read More
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Create New Project */}
          <div className="flex justify-center mb-12">
            <Link to="/create-wedding-project">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#b06a5d] hover:bg-[#8d5347] text-white px-8 py-3 rounded-xl font-semibold transition-colors duration-200 shadow-sm hover:shadow-md"
              >
                + Create New Wedding Project
              </motion.button>
            </Link>
          </div>

          {/* Existing Projects Section */}
          <h2 className="text-2xl font-bold mb-6 text-[#8d5347] text-center">Your Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.length === 0 ? (
              <div className="col-span-full text-center py-16 text-gray-400">
                <div className="w-16 h-16 rounded-full bg-[#f0d9d3] flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#b06a5d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <p className="font-medium text-[#b06a5d] mb-1">No projects yet</p>
                <p className="text-sm">Create your first wedding project to get started</p>
              </div>
            ) : (
              projects.map((project, i) => (
                <motion.div
                  key={project._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Card project={project} onEdit={handleEdit} onDelete={handleDelete} />
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
