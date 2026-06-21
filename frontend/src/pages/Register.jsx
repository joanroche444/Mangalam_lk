import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";
import { useSignup } from "../hooks/useSignup";
import logo from "../assets/logoMangalam.png";

const inputClass = (touched, error) =>
  `w-full px-4 py-3 rounded-xl border text-sm transition-all outline-none focus:ring-2 focus:ring-[#b06a5d]/30 focus:border-[#b06a5d] ${
    touched && error
      ? "border-red-400 bg-red-50"
      : "border-gray-200 bg-gray-50 hover:border-[#b06a5d]/50"
  }`;

const Register = () => {
  const navigate = useNavigate();
  const { signup, error, isLoading } = useSignup();

  const validationSchema = Yup.object().shape({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string().matches(/^[0-9]{10}$/, "Invalid phone number"),
    password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
    confirmPassword: Yup.string().oneOf([Yup.ref("password"), null], "Passwords must match").required("Confirm password is required"),
    role: Yup.string().oneOf(["couple", "vendor"]).required("Role is required"),
  });

  const formik = useFormik({
    initialValues: { firstName: "", lastName: "", email: "", phone: "", password: "", confirmPassword: "", role: "couple" },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      const { confirmPassword, ...submitData } = { ...values, phone: values.phone || "" };
      const { success, error } = await signup(submitData);
      if (success) {
        toast.success("Registration successful! Redirecting...");
        setTimeout(() => navigate("/"), 2000);
      } else {
        toast.error(error);
      }
      setSubmitting(false);
    },
  });

  const fields = [
    { name: "firstName", label: "First Name", type: "text", half: true },
    { name: "lastName", label: "Last Name", type: "text", half: true },
    { name: "email", label: "Email Address", type: "email", half: false },
    { name: "phone", label: "Phone Number (optional)", type: "tel", half: false },
    { name: "password", label: "Password", type: "password", half: true },
    { name: "confirmPassword", label: "Confirm Password", type: "password", half: true },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="hidden lg:flex lg:w-2/5 bg-gradient-to-br from-[#8d5347] via-[#b06a5d] to-[#d4857a] flex-col items-center justify-center p-12 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-white blur-3xl" />
        </div>
        <div className="relative z-10 text-center">
          <motion.img
            src={logo}
            alt="Mangalam"
            className="h-20 mx-auto mb-8 drop-shadow-xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />
          <motion.h1
            className="text-3xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Start Your Journey
          </motion.h1>
          <motion.p
            className="text-white/80 max-w-xs mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Join thousands of couples planning their perfect wedding day.
          </motion.p>
          <motion.div
            className="mt-10 space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {["Guest management", "Budget tracking", "Vendor directory", "Timeline planning"].map((feat, i) => (
              <div key={i} className="flex items-center gap-3 text-white/90">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-sm">{feat}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Right panel */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex-1 flex items-center justify-center bg-[#f9efe7] p-8 overflow-y-auto"
      >
        <div className="w-full max-w-lg py-6">
          <div className="lg:hidden text-center mb-6">
            <img src={logo} alt="Mangalam" className="h-14 mx-auto" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold text-[#8d5347] mb-1">Create Account</h2>
            <p className="text-gray-500 text-sm mb-7">
              Already have an account?{" "}
              <Link to="/login" className="text-[#b06a5d] font-medium hover:text-[#8d5347] transition-colors">
                Sign in
              </Link>
            </p>

            <form onSubmit={formik.handleSubmit}>
              <div className="grid grid-cols-2 gap-4 mb-4">
                {fields.filter(f => f.half).map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">{field.label}</label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={formik.values[field.name]}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={inputClass(formik.touched[field.name], formik.errors[field.name])}
                    />
                    {formik.touched[field.name] && formik.errors[field.name] && (
                      <p className="mt-1 text-xs text-red-500">{formik.errors[field.name]}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-4">
                {fields.filter(f => !f.half).map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">{field.label}</label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={formik.values[field.name]}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={inputClass(formik.touched[field.name], formik.errors[field.name])}
                    />
                    {formik.touched[field.name] && formik.errors[field.name] && (
                      <p className="mt-1 text-xs text-red-500">{formik.errors[field.name]}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">I am a…</label>
                <div className="grid grid-cols-2 gap-3">
                  {["couple", "vendor"].map((role) => (
                    <label
                      key={role}
                      className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all ${
                        formik.values.role === role
                          ? "border-[#b06a5d] bg-[#f0d9d3] text-[#8d5347]"
                          : "border-gray-200 bg-gray-50 text-gray-600 hover:border-[#b06a5d]/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={role}
                        checked={formik.values.role === role}
                        onChange={formik.handleChange}
                        className="sr-only"
                      />
                      <span className="capitalize font-medium text-sm">{role}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 mb-5">
                <input type="checkbox" id="terms" required className="w-4 h-4 accent-[#b06a5d] rounded" />
                <label htmlFor="terms" className="text-sm text-gray-600">
                  I agree to the{" "}
                  <a href="#" className="text-[#b06a5d] underline">Terms and Conditions</a>
                </label>
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm bg-red-50 px-4 py-2 rounded-lg mb-4"
                >
                  {error}
                </motion.p>
              )}

              <motion.button
                type="submit"
                disabled={formik.isSubmitting || isLoading}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full bg-[#b06a5d] hover:bg-[#8d5347] text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {formik.isSubmitting || isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Creating Account…
                  </span>
                ) : (
                  "Create Account"
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.div>

      <ToastContainer position="top-right" autoClose={5000} />
    </div>
  );
};

export default Register;
