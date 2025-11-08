import { Mail, Phone, MapPin } from "lucide-react";

const Intro = () => {
  return (
    <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-8 md:p-12">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-5xl font-bold shadow-xl">
          UZ
        </div>

        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Umer Zaheer</h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-6">
            Full Stack Developer
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start text-sm md:text-base">
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-400" />
              <a
                href="mailto:f2022266806@umt.edu.pk"
                className="hover:text-blue-400 transition-colors"
              >
                f2022266806@umt.edu.pk
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-blue-400" />
              <a
                href="tel:03314201050"
                className="hover:text-blue-400 transition-colors"
              >
                0331-4201050
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-400" />
              <span>Pakistan</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro;
