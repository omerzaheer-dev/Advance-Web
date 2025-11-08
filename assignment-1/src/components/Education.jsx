import { GraduationCap } from "lucide-react";

const Education = () => {
  const educationHistory = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Management and Technology (UMT)",
      year: "2022 - Present",
      description:
        "Focusing on software engineering, web development, and data structures.",
    },
    {
      degree: "Higher Secondary School Certificate",
      institution: "Local College",
      year: "2020 - 2022",
      description:
        "Pre-Engineering with focus on Mathematics and Computer Science.",
    },
  ];

  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <GraduationCap className="w-6 h-6 text-blue-600" />
        <h2 className="text-3xl font-bold text-slate-800">Education</h2>
      </div>
      <div className="space-y-6">
        {educationHistory.map((edu, index) => (
          <div
            key={index}
            className="relative pl-8 pb-6 border-l-2 border-blue-600 last:pb-0"
          >
            <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-blue-600 border-4 border-white"></div>
            <div className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-slate-800 mb-1">
                {edu.degree}
              </h3>
              <p className="text-blue-600 font-medium mb-2">
                {edu.institution}
              </p>
              <p className="text-slate-500 text-sm mb-3">{edu.year}</p>
              <p className="text-slate-700">{edu.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
