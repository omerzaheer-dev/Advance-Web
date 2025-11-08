import React from "react";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

// Left Sidebar Component
const LeftSidebar = ({ data }) => {
  return (
    <div className="bg-slate-800 text-white p-6">
      {/* Profile */}
      <div className="mb-6">
        <div className="w-32 h-32 mx-auto rounded-full bg-slate-700 flex items-center justify-center text-4xl font-bold mb-4">
          UZ
        </div>
        <h1 className="text-xl font-bold text-center">{data.name}</h1>
        <p className="text-blue-300 text-sm text-center mt-1">{data.title}</p>
      </div>

      {/* Contact */}
      <div className="mb-6">
        <h3 className="text-sm font-bold mb-3 uppercase tracking-wider">
          Contact
        </h3>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <Mail size={14} />
            <span className="break-all">{data.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={14} />
            <span>{data.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} />
            <span>{data.location}</span>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="mb-6">
        <h3 className="text-sm font-bold mb-3 uppercase tracking-wider">
          Skills
        </h3>
        <div className="space-y-3">
          {data.skills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between text-xs mb-1">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded h-1.5">
                <div
                  className="bg-blue-400 h-1.5 rounded"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Social */}
      <div>
        <h3 className="text-sm font-bold mb-3 uppercase tracking-wider">
          Links
        </h3>
        <div className="flex gap-3">
          <Github size={20} />
          <Linkedin size={20} />
        </div>
      </div>
    </div>
  );
};

// Right Content Component
const RightContent = ({ data }) => {
  return (
    <div className="p-8">
      {/* About */}
      <section className="mb-6">
        <h2 className="text-lg font-bold text-slate-800 mb-2 uppercase tracking-wide border-b-2 border-blue-600 pb-1">
          Profile
        </h2>
        <p className="text-gray-700 text-sm leading-relaxed">{data.about}</p>
      </section>

      {/* Objectives */}
      <section className="mb-6">
        <h2 className="text-lg font-bold text-slate-800 mb-2 uppercase tracking-wide border-b-2 border-blue-600 pb-1">
          Objectives
        </h2>
        <ul className="space-y-1">
          {data.objectives.map((obj, index) => (
            <li
              key={index}
              className="text-gray-700 text-sm pl-4 relative before:content-['▸'] before:absolute before:left-0 before:text-blue-600"
            >
              {obj}
            </li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section className="mb-6">
        <h2 className="text-lg font-bold text-slate-800 mb-2 uppercase tracking-wide border-b-2 border-blue-600 pb-1">
          Education
        </h2>
        {data.education.map((edu, index) => (
          <div key={index} className="mb-3">
            <div className="flex justify-between items-baseline">
              <h3 className="font-bold text-slate-800 text-sm">{edu.degree}</h3>
              <span className="text-blue-600 text-xs font-semibold">
                {edu.year}
              </span>
            </div>
            <p className="text-gray-600 text-xs font-medium">
              {edu.institution}
            </p>
            <p className="text-gray-600 text-xs mt-1">{edu.description}</p>
          </div>
        ))}
      </section>

      {/* Experience */}
      <section className="mb-6">
        <h2 className="text-lg font-bold text-slate-800 mb-2 uppercase tracking-wide border-b-2 border-blue-600 pb-1">
          Experience
        </h2>
        {data.experience.map((exp, index) => (
          <div key={index} className="mb-3">
            <div className="flex justify-between items-baseline">
              <h3 className="font-bold text-slate-800 text-sm">
                {exp.position}
              </h3>
              <span className="text-blue-600 text-xs font-semibold">
                {exp.period}
              </span>
            </div>
            <p className="text-gray-600 text-xs font-medium mb-1">
              {exp.company}
            </p>
            <ul className="space-y-0.5">
              {exp.responsibilities.map((resp, idx) => (
                <li
                  key={idx}
                  className="text-gray-700 text-xs pl-4 relative before:content-['•'] before:absolute before:left-0"
                >
                  {resp}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Portfolio */}
      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-2 uppercase tracking-wide border-b-2 border-blue-600 pb-1">
          Projects
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {data.projects.map((project, index) => (
            <div key={index} className="border border-gray-300 p-3 rounded">
              <h3 className="font-bold text-slate-800 text-sm mb-1">
                {project.name}
              </h3>
              <p className="text-gray-600 text-xs mb-2">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// Main App Component
export default function CApp() {
  const cvData = {
    name: "Umer Zaheer",
    title: "Full Stack Developer",
    email: "f2022266806@umt.edu.pk",
    phone: "03314201050",
    location: "Pakistan",
    about:
      "Passionate Full Stack Developer with expertise in modern web technologies. Skilled in building efficient, scalable applications with React, Node.js, and Express. Strong foundation in both frontend and backend development with a commitment to clean code and best practices.",
    objectives: [
      "Build innovative web applications that solve real-world problems",
      "Expand technical skills in emerging technologies",
      "Contribute to open-source projects",
      "Work with dynamic teams on impactful projects",
    ],
    skills: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 88 },
      { name: "React", level: 85 },
      { name: "Node.js", level: 80 },
      { name: "Express", level: 78 },
      { name: "Mongoose", level: 75 },
      { name: "Python", level: 70 },
    ],
    education: [
      {
        degree: "Bachelor's in Computer Science",
        institution: "University of Management and Technology (UMT)",
        year: "2022 - Present",
        description:
          "Focus on software development, data structures, algorithms, and web technologies.",
      },
      {
        degree: "Intermediate in Computer Science",
        institution: "Higher Secondary School",
        year: "2020 - 2022",
        description:
          "Foundation in programming fundamentals and computer science.",
      },
    ],
    experience: [
      {
        position: "Full Stack Developer Intern",
        company: "Tech Solutions Inc.",
        period: "2023 - Present",
        responsibilities: [
          "Developed responsive web applications using React and Node.js",
          "Implemented RESTful APIs with Express and MongoDB",
          "Collaborated with teams using Git version control",
          "Optimized application performance",
        ],
      },
      {
        position: "Frontend Developer",
        company: "Freelance Projects",
        period: "2022 - 2023",
        responsibilities: [
          "Created custom websites for small businesses",
          "Implemented modern UI/UX designs with React",
          "Ensured cross-browser compatibility",
        ],
      },
    ],
    projects: [
      {
        name: "E-Commerce Platform",
        description:
          "Online shopping platform with cart and payment integration.",
        technologies: ["React", "Node.js", "MongoDB"],
      },
      {
        name: "Task Manager",
        description: "Collaborative task manager with real-time updates.",
        technologies: ["React", "Socket.io"],
      },
      {
        name: "Portfolio Site",
        description: "Personal portfolio with animations.",
        technologies: ["React", "CSS3"],
      },
      {
        name: "Weather App",
        description: "Real-time weather with forecasts.",
        technologies: ["React", "API"],
      },
      {
        name: "Blog Platform",
        description: "Full-stack blog with authentication.",
        technologies: ["MERN"],
      },
      {
        name: "Chat App",
        description: "Real-time messaging application.",
        technologies: ["WebSocket"],
      },
    ],
  };

  return (
    <div className="flex max-w-[1000px] mx-auto my-8 shadow-2xl bg-white">
      <div className="w-[280px]">
        <LeftSidebar data={cvData} />
      </div>
      <div className="flex-1">
        <RightContent data={cvData} />
      </div>
    </div>
  );
}
