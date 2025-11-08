import { Target } from "lucide-react";

const Objectives = () => {
  const objectives = [
    "Build innovative and scalable web applications that solve real-world problems",
    "Continuously expand my technical expertise in emerging technologies",
    "Contribute to meaningful projects that make a positive impact",
    "Collaborate with talented teams to deliver exceptional user experiences",
  ];

  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <Target className="w-6 h-6 text-blue-600" />
        <h2 className="text-3xl font-bold text-slate-800">Objectives</h2>
      </div>
      <ul className="space-y-3">
        {objectives.map((objective, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold mt-1">
              {index + 1}
            </span>
            <p className="text-slate-700 text-lg">{objective}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Objectives;
