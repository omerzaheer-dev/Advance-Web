import { Code2 } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express", "MongoDB", "Mongoose"],
    },
    {
      category: "Programming",
      skills: ["Python", "JavaScript", "TypeScript"],
    },
  ];

  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <Code2 className="w-6 h-6 text-blue-600" />
        <h2 className="text-3xl font-bold text-slate-800">
          Professional Skills
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
          >
            <h3 className="text-xl font-semibold text-slate-800 mb-4 pb-2 border-b-2 border-blue-600">
              {category.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, skillIndex) => (
                <span
                  key={skillIndex}
                  className="px-4 py-2 bg-white text-slate-700 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
