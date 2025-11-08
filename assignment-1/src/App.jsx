import Intro from "./components/Intro";
import About from "./components/About";
import Objectives from "./components/Objectives";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Portfolio from "./components/Portfolio";
import CApp from "./components/cp";

function App() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow-2xl rounded-2xl overflow-hidden">
            <Intro />
            <div className="p-8 md:p-12 space-y-12">
              <About />
              <Objectives />
              <Skills />
              <Education />
              <Experience />
              <Portfolio />
            </div>
          </div>
        </div>
      </div>
      <CApp />
    </>
  );
}

export default App;
