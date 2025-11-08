import { User } from "lucide-react";

const About = () => {
  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <User className="w-6 h-6 text-blue-600" />
        <h2 className="text-3xl font-bold text-slate-800">About Me</h2>
      </div>
      <div className="border-l-4 border-blue-600 pl-6">
        <p className="text-slate-700 text-lg leading-relaxed">
          Passionate Full Stack Developer with expertise in modern web
          technologies. I specialize in building scalable, user-centric
          applications using the MERN stack. With a strong foundation in both
          frontend and backend development, I bring ideas to life through clean
          code and elegant design. Always eager to learn new technologies and
          tackle challenging problems.
        </p>
      </div>
    </section>
  );
};

export default About;
