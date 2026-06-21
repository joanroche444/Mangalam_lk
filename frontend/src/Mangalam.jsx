import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Herosectionlogo from "./assets/herosection.jpeg";
import { useAuthContext } from "./hooks/useAuthContext";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./components/ui/Carousel";
import Testimonial from "./components/ui/Testimonial";
import Footer from "./components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const Mangalam = () => {
  const navigate = useNavigate();
  const { user } = useAuthContext();

  const handleGetStarted = () => navigate(user ? "/dashboard" : "/signup");

  const features = [
    {
      title: "Budget Tracker",
      desc: "Keep track of all your expenses and stay within budget.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Guest Management",
      desc: "Manage your guest list, RSVPs, and seating arrangements.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: "Timeline Planning",
      desc: "Create a detailed timeline to ensure a smooth event.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: "Vendor Directory",
      desc: "Find and connect with the best vendors in your area.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
  ];

  const steps = [
    { step: 1, title: "Create an Account", desc: "Sign up and set up your wedding profile with all the important details." },
    { step: 2, title: "Plan Your Wedding", desc: "Use our tools to manage your budget, guests, vendors, and timeline." },
    { step: 3, title: "Enjoy Your Day", desc: "Relax and enjoy your special day knowing everything is organized." },
  ];

  return (
    <div className="overflow-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[620px] md:h-[720px] overflow-hidden">
        <div className="absolute inset-0 bg-black/35 z-10" />
        <motion.img
          src={Herosectionlogo}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
        />
        <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            Plan Your Perfect{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#f0d9d3] to-white">
              Dream Wedding Day
            </span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Everything you need to organize your special day, all in one place.
          </motion.p>
          <motion.button
            onClick={handleGetStarted}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="bg-[#b06a5d] hover:bg-[#8d5347] text-white py-3.5 px-8 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-colors duration-200"
          >
            Get Started
          </motion.button>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-white">
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">Plan With Ease</h2>
          <p className="text-gray-500 max-w-md mx-auto">Everything you need to make your wedding perfect</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {features.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#f0d9d3] flex items-center justify-center text-[#b06a5d] mb-5 group-hover:bg-[#b06a5d] group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-[#b06a5d] transition-colors">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-[#f9efe7]">
        <div className="container mx-auto max-w-4xl">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-14"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            How It Works
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-[16.67%] right-[16.67%] h-0.5 bg-[#e0c9c3]" />

            {steps.map((item, index) => (
              <motion.div
                key={index}
                className="text-center relative z-10"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: index * 0.15 }}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-[#b06a5d] shadow-md"
                >
                  <span className="text-2xl font-bold text-[#b06a5d]">{item.step}</span>
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm max-w-xs mx-auto leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Happy Couples
          </motion.h2>
          <Carousel className="w-full max-w-4xl mx-auto">
            <CarouselContent>
              <CarouselItem>
                <Testimonial
                  quote="This platform made planning our wedding so much easier! We were able to stay organized and on budget."
                  author="Sarah & Michael"
                  image="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=200&q=80"
                />
              </CarouselItem>
              <CarouselItem>
                <Testimonial
                  quote="The guest management feature was a lifesaver. We could easily track RSVPs and meal preferences."
                  author="Jessica & David"
                  image="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=200&q=80"
                />
              </CarouselItem>
              <CarouselItem>
                <Testimonial
                  quote="Finding vendors through this platform was so convenient. We found our perfect photographer and caterer!"
                  author="Emily & James"
                  image="https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?w=200&q=80"
                />
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious className="-left-4 bg-white shadow-lg hover:bg-[#f9efe7] transition-colors" />
            <CarouselNext className="-right-4 bg-white shadow-lg hover:bg-[#f9efe7] transition-colors" />
          </Carousel>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#8d5347] to-[#b06a5d] relative overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-white/5 blur-2xl" />
        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Are you a professional planner, vendor or venue?
          </motion.h2>
          <motion.p
            className="text-white/75 text-lg mb-10 max-w-xl mx-auto"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            Join our platform to connect with couples and showcase your services.
          </motion.p>
          <motion.button
            onClick={() => navigate("/signup")}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="bg-white text-[#b06a5d] hover:bg-[#f0d9d3] px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Business Portal
          </motion.button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Mangalam;
