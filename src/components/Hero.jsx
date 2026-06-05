import { motion } from "framer-motion";
import { Camera, PlayCircle } from "lucide-react";
import logo from "../assets/marblelens-logo.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0F1F] text-white">

      {/* Background Glow Effects */}

      <div className="absolute w-125 h-125 bg-blue-500/20 blur-[180px] rounded-full top-0 left-0" />

      <div className="absolute w-100 h-100 bg-cyan-400/10 blur-[180px] rounded-full bottom-0 right-0" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-white/5 backdrop-blur">
              <Camera size={16} />
              Premium Photo & Video Editing
            </span>

            <h1 className="text-5xl md:text-7xl font-bold mt-6 leading-tight">
              Capture.
              <span className="block text-blue-500">
                Edit.
              </span>
              Elevate.
            </h1>

            <p className="text-gray-300 text-xl mt-6 max-w-xl leading-relaxed">
              Professional photo editing, cinematic video production,
              AI-generated content, social media creatives,
              and creative branding solutions that help your business
              stand out from the crowd.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition duration-300 shadow-lg shadow-blue-500/30">
                Get Free Quote
              </button>

              <button className="border border-white/20 px-8 py-4 rounded-xl flex items-center gap-2 backdrop-blur hover:bg-white/5 transition">
                <PlayCircle size={18} />
                View Portfolio
              </button>

            </div>

            <div className="flex gap-8 mt-12 text-sm text-gray-400">
              <div>
                <span className="text-2xl font-bold text-white block">
                  500+
                </span>
                Projects Completed
              </div>

              <div>
                <span className="text-2xl font-bold text-white block">
                  100+
                </span>
                Happy Clients
              </div>

              <div>
                <span className="text-2xl font-bold text-white block">
                  5★
                </span>
                Service Quality
              </div>
            </div>

          </motion.div>

          {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="flex justify-center"
          >
            <div className="relative">

              {/* Glow */}

              <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full scale-110" />

              {/* Floating Logo */}

              <motion.img
                src={logo}
                alt="Marble Lens Creative Studio"
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 w-95 md:w-137.5 drop-shadow-[0_0_60px_rgba(59,130,246,0.5)]"
              />

            </div>
          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Hero;