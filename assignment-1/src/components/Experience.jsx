import { Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      position: "Full Stack Developer Intern",
      company: "Tech Solutions",
      period: "2024 - Present",
      responsibilities: [
        "Developed responsive web applications using React and Node.js",
        "Implemented RESTful APIs and integrated MongoDB databases",
        "Collaborated with design team to create intuitive user interfaces",
        "Optimized application performance and reduced load times by 30%",
      ],
    },
    {
      position: "Junior Web Developer",
      company: "Digital Agency",
      period: "2023 - 2024",
      responsibilities: [
        "Built and maintained client websites using HTML, CSS, and JavaScript",
        "Implemented responsive designs for mobile and tablet devices",
        "Worked with team to deliver projects on time and within budget",
        "Provided technical support and maintenance for existing websites",
      ],
    },
  ];

  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <Briefcase className="w-6 h-6 text-blue-600" />
        <h2 className="text-3xl font-bold text-slate-800">Experience</h2>
      </div>
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
              <div>
                <h3 className="text-xl font-semibold text-slate-800">
                  {exp.position}
                </h3>
                <p className="text-blue-600 font-medium">{exp.company}</p>
              </div>
              <span className="text-slate-500 text-sm mt-2 md:mt-0">
                {exp.period}
              </span>
            </div>
            <ul className="space-y-2">
              {exp.responsibilities.map((responsibility, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700">
                  <span className="text-blue-600 mt-1.5">•</span>
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
