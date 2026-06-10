import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center scroll-mt-32"
    >
      <div className="w-full px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_0.9fr] gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">

            <div>
              <span
                className="
                  inline-block
                  px-4 py-2
                  rounded-full
                  border border-cyan-500/20
                  bg-slate-900/60
                  backdrop-blur-md
                  text-cyan-400
                  font-semibold
                "
              >
                Full Stack AI Engineer
              </span>
            </div>

            <div className="space-y-6">
              <h1
                className="
                  text-5xl
                  md:text-6xl
                  lg:text-7xl
                  font-bold
                  leading-[1.1]
                "
              >
                Crafting{" "}
                <span className="text-cyan-400 drop-shadow-[0_0_35px_rgba(34,211,238,1)]">
                  digital experiences
                </span>
                <br />
                with{" "}
                <span className="italic font-normal">
                  precision.
                </span>
              </h1>

              <p className="max-w-xl text-lg text-slate-300 leading-relaxed">
                Full Stack AI Engineer passionate about building
                intelligent applications using Machine Learning,
                Generative AI, and modern web technologies.
                Transforming ideas into scalable digital products
                that create real-world impact.v
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="
                  px-6 py-3
                  rounded-full
                  bg-cyan-600
                  text-white
                  font-medium
                  transition-all
                  duration-300
                  hover:bg-cyan-700
                  hover:scale-95
                  hover:shadow-lg
                  hover:shadow-cyan-600/30
                "
              >
                Contact Me
              </a>

              <a 
              className="
                  px-6 py-3
                  rounded-full
                  bg-slate-900/70
                  text-white
                  font-medium
                  border border-white/10
                  backdrop-blur-md
                  transition-all
                  duration-300
                  hover:bg-slate-800
                  hover:border-cyan-500/20
                  hover:-translate-y-0.5
                "
                href="/public/Achintya_Pathak_latestresume.pdf">
                   Download CV
              </a>
                
              
              
            </div>
          </div>

          {/* Right Content */}
          <div className="animate-fade-in hidden lg:flex justify-center">
            <div className="relative">

              {/* Glow */}
              <div className="absolute inset-0 bg-cyan-500/10 blur-[120px]" />

              {/* Terminal Card */}
              <div
                className="
                
                  relative
                  w-[500px]
                  rounded-3xl
                  overflow-hidden
                  border border-cyan-500/20
                  bg-slate-900/40
                  backdrop-blur-xl
                  shadow-[0_0_50px_rgba(34,211,238,0.15)]
                "
              >
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-5 py-4 border-b border-cyan-500/10">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />

                  <span className="ml-3 text-sm text-slate-400">
                    achintya-ai-terminal
                  </span>
                </div>

                {/* Terminal Body */}
                <div className="p-6 font-mono text-sm space-y-4">
                  <p className="text-cyan-400">
                    $ initialize portfolio
                    <span className="animate-pulse">|</span>
                  </p>

                  <p className="text-slate-300">
                    ✓ Loading Full Stack Modules...
                  </p>

                  <p className="text-slate-300">
                    ✓ Initializing AI Models...
                  </p>

                  <p className="text-slate-300">
                    ✓ Connecting LangChain Agents...
                  </p>

                  <p className="text-slate-300">
                    ✓ Deploying Production APIs...
                  </p>

                  <p className="text-green-400">
                    ✓ System Ready
                  </p>

                  <div className="pt-4 border-t border-cyan-500/10 space-y-3">
                    <p>
                      <span className="text-cyan-400">
                        Tech:
                      </span>{" "}
                      React • Node.js • Express • MongoDB
                    </p>

                    <p>
                      <span className="text-cyan-400">
                        AI:
                      </span>{" "}
                      TensorFlow • PyTorch • LangChain • RAG
                    </p>

                    <p>
                      <span className="text-cyan-400">
                        Languages:
                      </span>{" "}
                      Python • JavaScript • SQL • Java
                    </p>

                    <p>
                      <span className="text-cyan-400">
                        Focus:
                      </span>{" "}
                      Full Stack AI Applications
                    </p>

                    <p>
                      <span className="text-cyan-400">
                        Status:
                      </span>{" "}
                      Open to Internships & Opportunities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;