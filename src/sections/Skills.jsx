import React from "react";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python","Java", "JavaScript", "SQL","C/C++"],
  },
  {
    title: "Machine Learning",
    skills: [
      "Scikit-Learn",
      "XGBoost",
      "Feature Engineering",
      "Model Evaluation",
      "Hyperparameter Tuning",
      "Classification",
      "Regression",
      "Clustering",
    ],
  },
  {
    title: "Deep Learning",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Neural Networks",
      "CNNs",
      "Transfer Learning",
    ],
  },
  {
    title: "Generative AI & LLMs",
    skills: [
      "LangChain",
      "RAG",
      "Prompt Engineering",
      "Vector Databases",
      "Embeddings",
      "AI Agents",
    ],
  },
  {
    title: "Data Science",
    skills: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Data Cleaning",
      "EDA",
    ],
  },
  {
    title: "Web Development",
    skills: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "REST APIs",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Jupyter Notebook",
      "VS Code",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto">
            Technologies, frameworks, and tools I use to build
            scalable web applications and intelligent AI solutions.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="
                group
                rounded-3xl
                border border-cyan-500/10
                bg-slate-900/40
                backdrop-blur-md
                p-6
                transition-all
                duration-300
                hover:border-cyan-400/40
                hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]
                hover:-translate-y-1
              "
            >
              <h3 className="text-xl font-semibold text-cyan-400 mb-5">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="
                      px-3 py-1.5
                      rounded-full
                      text-sm
                      bg-cyan-500/10
                      border border-cyan-500/20
                      text-slate-200
                      transition-all
                      duration-300
                      hover:bg-cyan-500/20
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;