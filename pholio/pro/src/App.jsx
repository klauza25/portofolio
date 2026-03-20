import { useState, useEffect, useCallback } from "react";
import { motion } from 'framer-motion';
import klausImg from "./assets/img/klaus.jpg";
import md from "./assets/img/md.png";
import forkid from "./assets/img/forkids.png";
import bright from "./assets/img/brightline.png";
import estimforsante from "./assets/img/estimforsante.png";

function App() {
  const [typewriterText, setTypewriterText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const profession = "Développeur Full Stack & Formateur";
  const projects = [
    {
      title: "Yekolab for Kids",
      description: "Plateforme d'apprentissage robotique",
      image: forkid,
      technologies: ["React", "Node.js", "MongoDB"],
      github: "https://github.com/votre-username/task-manager",
      demo: "https://task-manager-demo.com"
    },
    {
      title: "MDTECHCONGO",
      description: "Plateforme médicale",
      image: md,
      technologies: ["Django", "Python", "HTML/CSS", "JavaScript"],
      github: "https://github.com/votre-username/immoplus",
      demo: "https://immoplus-demo.com"
    },
    {
      title: "Brightline",
      description: "Service professionnel",
      image: bright,
      technologies: ["React", "Tailwind CSS", "JavaScript"],
      github: "https://github.com/votre-username/portfolio",
      demo: "https://votre-portfolio.com"
    },
    {
      title: "EstimForSante",
      description: "Plateforme d'estimation santé",
      image: estimforsante,
      technologies: ["Django", "Python", "React"],
      github: "https://github.com/votre-username/estimforsante",
      demo: "https://estimforsante.onrender.com/accounts/login/"
    }
  ];

  const skills = [
    { name: "TailwindCSS", level: 90 },
    { name: "React", level: 80 },
    { name: "Django", level: 75 },
    { name: "Python", level: 85 },
    { name: "JavaScript", level: 70 },
    { name: "Bootstrap", level: 65 }
  ];

  useEffect(() => {
    let index = 0;
    let direction = 1;
    const typeEffect = () => {
      if (direction === 1) {
        if (index < profession.length) {
          setTypewriterText(profession.slice(0, index + 1));
          index++;
        } else {
          direction = -1;
          setTimeout(typeEffect, 1500);
          return;
        }
      } else {
        if (index > 0) {
          setTypewriterText(profession.slice(0, index - 1));
          index--;
        } else {
          direction = 1;
        }
      }
      setTimeout(typeEffect, direction === 1 ? 120 : 80);
    };
    typeEffect();

    const cursorInterval = setInterval(() => setShowCursor(prev => !prev), 500);
    return () => clearInterval(cursorInterval);
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/95 border-b border-slate-700/50 shadow-2xl">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="flex items-center justify-between py-4">
            <div className="text-2xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Klaus Portfolio
            </div>
            <div className="hidden lg:flex gap-8">
              {['#home', '#projects', '#skills', '#contact'].map((id, i) => (
                <button key={i} onClick={() => scrollToSection(id)} className="font-semibold text-slate-300 hover:text-white py-2 px-4 relative group">
                  {id === '#home' && 'Accueil'}
                  {id === '#projects' && 'Projets'}
                  {id === '#skills' && 'Skills'}
                  {id === '#contact' && 'Contact'}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 group-hover:w-full transition-all" />
                </button>
              ))}
            </div>
            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-xl bg-slate-800/50 hover:bg-slate-700/50">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </nav>
          {mobileMenuOpen && (
            <div className="lg:hidden backdrop-blur-xl bg-slate-900/95 rounded-2xl p-6 shadow-2xl border border-slate-700 mb-4">
              {['#home', '#projects', '#skills', '#contact'].map((id, i) => (
                <button key={i} onClick={() => scrollToSection(id)} className="w-full text-left py-3 px-4 rounded-xl hover:bg-slate-800/50 font-semibold">
                  {id === '#home' && 'Accueil'}
                  {id === '#projects' && 'Projets'}
                  {id === '#skills' && 'Skills'}
                  {id === '#contact' && 'Contact'}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="h-24" />

      {/* Hero */}
      <section id="home" className="min-h-screen flex items-center px-6 py-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl lg:text-7xl font-black mb-8 leading-tight bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
              SAMBA KLAUS
            </h1>
            <div className="text-3xl lg:text-4xl font-mono mb-8">
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                {typewriterText}
              </span>
              <span className={`ml-2 w-4 h-10 bg-indigo-400 inline-block ${showCursor ? 'animate-pulse' : ''}`} />
            </div>
            <p className="text-xl mb-12 max-w-lg leading-relaxed text-slate-300">
              Étudiant L3 Génie Informatique | Développeur Full Stack | Formateur
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => scrollToSection('#contact')} className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-indigo-500/50 hover:scale-105 transition-all">
                Me Contacter
              </button>
              <button onClick={() => scrollToSection('#projects')} className="px-8 py-4 border-2 border-slate-600 text-slate-300 font-bold rounded-2xl hover:bg-slate-800 hover:border-indigo-500 transition-all">
                Voir Projets
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-3xl blur-xl animate-pulse" />
            <img src={klausImg} alt="Klaus" className="relative w-full max-w-lg mx-auto rounded-3xl shadow-2xl border-8 border-slate-800/50 hover:scale-105 transition-all duration-500 mx-auto block" />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-32 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl font-black text-center mb-24 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
          >
            Mes Projets
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-12">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02, y: -10 }}
                className="group bg-slate-900/70 backdrop-blur-xl rounded-3xl p-10 border border-slate-700/50 shadow-2xl hover:shadow-2xl hover:shadow-indigo-500/25 transition-all duration-500 overflow-hidden"
              >
                <div className="relative mb-8 h-64 rounded-2xl overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <h3 className="absolute bottom-8 left-8 right-8 text-2xl font-bold text-white drop-shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-500">
                    {project.title}
                  </h3>
                </div>
                <p className="text-slate-400 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.technologies.map((tech, j) => (
                    <span key={j} className="px-4 py-2 bg-slate-800/50 backdrop-blur rounded-xl text-sm hover:bg-indigo-500/20 transition-all">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.github} target="_blank" className="flex-1 text-center py-4 px-6 bg-slate-800/50 backdrop-blur rounded-xl font-semibold hover:bg-slate-700 transition-all">
                    Code
                  </a>
                  <a href={project.demo} target="_blank" className="flex-1 text-center py-4 px-6 bg-gradient-to-r from-indigo-600 to-purple-600 font-semibold rounded-xl hover:shadow-lg shadow-indigo-500/25 transition-all">
                    Demo
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl font-black text-center mb-24 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
          >
            Compétences
          </motion.h2>
          <div className="space-y-6">
            {skills.map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between mb-3">
                  <span className="text-xl font-bold">{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-800/50 rounded-full h-3 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-1000" style={{width: `${skill.level}%`}} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl font-black text-center mb-24 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
          >
            Contact
          </motion.h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-4xl font-bold mb-8">Commençons</h3>
              <div className="space-y-6 text-xl">
                <div className="flex items-center gap-4 p-6 bg-slate-900/50 backdrop-blur rounded-2xl">
                  <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l9 9 8-8" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold">Email</p>
                    <p>klauzabusiness@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-6 bg-slate-900/50 backdrop-blur rounded-2xl">
                  <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold">Téléphone</p>
                    <p>+242 06 781 37 40</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl p-12 border border-slate-700/50 shadow-2xl">
              <h3 className="text-3xl font-bold mb-8">Formulaire</h3>
              <form className="space-y-6">
                <input type="text" placeholder="Nom" className="w-full p-5 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-indigo-500 transition-all" />
                <input type="email" placeholder="Email" className="w-full p-5 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-indigo-500 transition-all" />
                <textarea rows="4" placeholder="Message" className="w-full p-5 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-indigo-500 transition-all resize-none" />
                <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 p-5 rounded-2xl font-bold text-lg shadow-lg hover:shadow-indigo-500/50 transition-all">
                  Envoyer Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;

