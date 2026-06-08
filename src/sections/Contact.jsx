import React from "react";
import {
  BsTelephoneFill,
  BsEnvelopeFill,
  BsLinkedin,
  BsGithub,
  BsArrowRight,
} from "react-icons/bs";
import { SiLeetcode } from "react-icons/si";

function Contact() {
  const contactInfo = [
    {
      title: "Phone",
      value: "7011299352",
      link: "tel:7011299352",
      icon: <BsTelephoneFill />,
    },
    {
      title: "Email",
      value: "achintya.pathak1306@gmail.com",
      link: "mailto:achintya.pathak1306@gmail.com",
      icon: <BsEnvelopeFill />,
    },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: <BsLinkedin />,
      link: "https://www.linkedin.com/in/achintya-pathak-8371a832a/",
    },
    {
      name: "GitHub",
      icon: <BsGithub />,
      link: "https://github.com/achintyap19",
    },
    {
      name: "LeetCode",
      icon: <SiLeetcode />,
      link: "https://leetcode.com/u/ELQMawsoGC/",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-28 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/4 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-teal-500/10 blur-[140px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-[0.3em] font-medium">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Let's Connect &
            <span className="block bg-gradient-to-r from-cyan-400 via-cyan-300 to-teal-300 bg-clip-text text-transparent pb-2">
              Build Something Great
            </span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto mt-6">
            Whether it's a project, internship opportunity, collaboration,
            or simply a conversation about AI and technology,
            I'd love to hear from you.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {contactInfo.map((item) => (
            <a
              key={item.title}
              href={item.link}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border border-cyan-500/10
                bg-slate-900/40
                backdrop-blur-xl
                p-8
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-cyan-400/40
                hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]
              "
            >
              <div className="text-3xl text-cyan-400 mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold mb-2">
                {item.title}
              </h3>

              <p className="text-slate-400 break-all">
                {item.value}
              </p>
            </a>
          ))}
        </div>

        {/* Social Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                rounded-3xl
                border border-cyan-500/10
                bg-slate-900/40
                backdrop-blur-xl
                p-6
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-cyan-400/40
                hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]
              "
            >
              <div className="flex items-center justify-between">
                <div className="text-3xl text-cyan-400">
                  {social.icon}
                </div>

                <BsArrowRight
                  className="
                    text-cyan-400
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                />
              </div>

              <h3 className="mt-4 text-xl font-semibold">
                {social.name}
              </h3>

              <p className="mt-2 text-slate-400 text-sm">
                Visit my {social.name} profile
              </p>
            </a>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="text-center mt-16">
          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=achintya.pathak1306@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-flex
    items-center
    gap-3
    px-8
    py-4
    rounded-full
    bg-gradient-to-r
    from-cyan-500
    to-teal-500
    font-semibold
    text-white
    transition-all
    duration-300
    hover:scale-95
    hover:shadow-lg
    hover:shadow-cyan-500/30
  "
>
  Start a Conversation
  <BsArrowRight />
</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;