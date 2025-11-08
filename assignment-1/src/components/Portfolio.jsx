import { Folder, ExternalLink, Github } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce application with cart functionality, user authentication, and payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      liveLink: "#",
      githubLink: "#",
    },
    {
      title: "Task Management System",
      description:
        "Collaborative task management app with real-time updates and team collaboration features.",
      technologies: ["React", "Express", "Mongoose", "Socket.io"],
      liveLink: "#",
      githubLink: "#",
    },
    {
      title: "Weather Dashboard",
      description:
        "Interactive weather application with location-based forecasts and historical data visualization.",
      technologies: ["React", "JavaScript", "API Integration", "CSS"],
      liveLink: "#",
      githubLink: "#",
    },
    {
      title: "Blog Platform",
      description:
        "Content management system for creating and publishing blog posts with rich text editor.",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      liveLink: "#",
      githubLink: "#",
    },
  ];

  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <Folder className="w-6 h-6 text-blue-600" />
        <h2 className="text-3xl font-bold text-slate-800">Portfolio</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1"
          >
            <h3 className="text-xl font-semibold text-slate-800 mb-3">
              {project.title}
            </h3>
            <p className="text-slate-700 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex gap-4">
              <a
                href={project.liveLink}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
              <a
                href={project.githubLink}
                className="flex items-center gap-2 text-slate-600 hover:text-slate-800 font-medium text-sm transition-colors"
              >
                <Github className="w-4 h-4" />
                Source Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
