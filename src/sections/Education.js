import React, { useState, useEffect } from 'react';
import { GraduationCap, Monitor, Target, BarChart3, Laptop, Rocket, Lightbulb, BookOpen, Microscope, Zap } from 'lucide-react';

export default function Education() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const education = [
    {
      degree: "MCA",
      fullForm: "Master of Computer Applications",
      institution: "Indira Gandhi National Open University (IGNOU)",
      year: "2022-2024",
      description: "Advanced computer applications with specialization in modern software development methodologies and emerging technologies.",
      icon: GraduationCap,
      color: "from-indigo-400 to-blue-500",
      borderColor: "border-indigo-400/30",
      skills: ["Software Engineering", "Database Systems", "AI & Machine Learning", "System Analysis", "Advanced Programming"],
      grade: "First Division",
      type: "master"
    },
    {
      degree: "BCA",
      fullForm: "Bachelor of Computer Applications",
      institution: "Xavier's College",
      year: "2019-2022",
      description: "Comprehensive foundation in computer science fundamentals and application development with focus on practical implementation.",
      icon: Monitor,
      color: "from-emerald-400 to-teal-500",
      borderColor: "border-emerald-400/30",
      skills: ["Programming Fundamentals", "Web Technologies", "Data Structures", "Computer Networks", "Software Development"],
      grade: "Distinction",
      type: "bachelor"
    }
  ];

  const floatingIcons = [BookOpen, GraduationCap, Lightbulb, Microscope, Zap];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Floating Elements - More Subtle */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => {
          const IconComponent = floatingIcons[i];
          return (
            <div
              key={i}
              className="absolute animate-float-subtle"
              style={{
                left: `${20 + i * 20}%`,
                top: `${10 + i * 15}%`,
                animationDelay: `${i * 2}s`,
              }}
            >
              <IconComponent className="w-12 h-12 text-white/5" />
            </div>
          );
        })}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        {/* Header - More Compact */}
        <div className={`text-center mb-16 transition-all duration-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-blue-200 to-indigo-300 bg-clip-text text-transparent">
            Education Journey
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Building expertise through quality education and continuous learning in computer applications
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-blue-500 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-blue-500 to-teal-500 transform md:-translate-x-px"></div>

          {education.map((edu, index) => {
            const IconComponent = edu.icon;
            return (
              <div 
                key={index}
                className={`relative mb-16 transition-all duration-700 delay-${index * 200} ${
                  isVisible ? 'translate-x-0 opacity-100' : index % 2 === 0 ? '-translate-x-8 opacity-0' : 'translate-x-8 opacity-0'
                }`}
              >
                {/* Timeline Node */}
                <div className={`absolute left-6 md:left-1/2 w-4 h-4 bg-gradient-to-r ${edu.color} rounded-full transform -translate-x-2 md:-translate-x-2 border-4 border-slate-800 shadow-lg animate-pulse-subtle`} style={{ top: '2rem' }}></div>

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
                  <div className={`group bg-white/5 backdrop-blur-sm border ${edu.borderColor} rounded-2xl p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1`}>
                    
                    {/* Card Header */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className="transform group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-8 h-8 text-white/80" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-2xl font-bold text-white">{edu.degree}</h3>
                          <span className={`px-3 py-1 text-xs font-semibold bg-gradient-to-r ${edu.color} text-white rounded-full`}>
                            {edu.grade}
                          </span>
                        </div>
                        <p className="text-sm text-white/60 mb-1">{edu.fullForm}</p>
                        <p className="text-lg font-semibold text-white/90">{edu.institution}</p>
                        <p className="text-sm text-white/60">{edu.year}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-white/80 leading-relaxed mb-6 group-hover:text-white/95 transition-colors duration-300">
                      {edu.description}
                    </p>

                    {/* Skills */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-white/90 uppercase tracking-wide">Key Areas</h4>
                      <div className="flex flex-wrap gap-2">
                        {edu.skills.map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="px-3 py-1 text-xs bg-white/10 text-white/80 rounded-full border border-white/20 hover:bg-white/20 hover:text-white transition-all duration-300 hover:scale-105"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Subtle Progress Bar */}
                    <div className="mt-6 w-full h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-r ${edu.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className={`mt-20 transition-all duration-800 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Target, label: "Academic Excellence", value: "First Division & Distinction" },
              { icon: BarChart3, label: "Years of Study", value: "5 Years" },
              { icon: Laptop, label: "Specialization", value: "Computer Applications" },
              { icon: Rocket, label: "Focus Area", value: "Modern Technologies" }
            ].map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="mb-3 group-hover:scale-110 transition-transform duration-300 flex justify-center">
                    <IconComponent className="w-6 h-6 text-white/80" />
                  </div>
                  <div className="text-xs uppercase tracking-wide text-white/60 mb-2">
                    {stat.label}
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {stat.value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Closing Section */}
        <div className={`text-center mt-16 transition-all duration-800 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-block p-6 bg-gradient-to-r from-indigo-500/10 to-blue-500/10 rounded-2xl border border-indigo-500/20 backdrop-blur-sm">
            <p className="text-white/80 flex items-center justify-center gap-3">
              <Lightbulb className="w-5 h-5" />
              Education is the foundation upon which innovation is built
            </p>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float-subtle {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
        
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        .animate-float-subtle {
          animation: float-subtle 8s ease-in-out infinite;
        }
        
        .animate-pulse-subtle {
          animation: pulse-subtle 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}