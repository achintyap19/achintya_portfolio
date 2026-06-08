import React from "react";
import { Rocket, Lightbulb, Code, Brain } from "lucide-react";

const highlights = [
  {
    icon: <Code size={28} />,
    title: "Clean Code",
    description:
      "Building scalable and maintainable applications with modern development practices.",
  },
  {
    icon: <Rocket size={28} />,
    title: "Performance",
    description:
      "Optimizing applications for speed, responsiveness, and exceptional user experiences.",
  },
  {
    icon: <Lightbulb size={28} />,
    title: "Innovation",
    description:
      "Exploring emerging technologies and transforming ideas into impactful solutions.",
  },
  {
    icon: <Brain size={28} />,
    title: "AI & ML",
    description:
      "Developing intelligent systems using Machine Learning, Deep Learning, and Generative AI.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative py-24 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-teal-500/10 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 ">
        {/* Heading */}
        <div className="text-center mb-16 ">
          <p className="text-cyan-400  font-medium tracking-wider uppercase ">
            About Me
          </p>

          <h2 className="text-4xl leading-[1.23] md:text-5xl font-bold mt-3">
            Turning Ideas Into
            <span className="block bg-gradient-to-r from-cyan-400 to-teal-300 bg-clip-text text-transparent">
              Intelligent Solutions
            </span>
          </h2>

          <p className="mt-7 text-slate-400 max-w-3xl mx-auto leading-relaxed">
            I'm a developer passionate about Web Development, Machine Learning,
            and Generative AI. I enjoy building modern digital experiences,
            solving complex problems, and creating applications that combine
            performance, usability, and innovation.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-16">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-cyan-400">10+</h3>
            <p className="text-slate-400">Projects</p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold text-cyan-400">15+</h3>
            <p className="text-slate-400">Technologies</p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold text-cyan-400">3+</h3>
            <p className="text-slate-400">AI Domains</p>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="
                group
                p-6
                rounded-3xl
                bg-slate-900/40
                backdrop-blur-md
                border border-cyan-500/10
                transition-all
                duration-300
                hover:border-cyan-400/40
                hover:-translate-y-2
                hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]
              "
            >
              <div className="text-cyan-400 mb-4">
                {item.icon}
              </div>

              <h3 className="font-semibold text-xl mb-3">
                {item.title}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;