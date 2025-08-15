import React from 'react';
import { FaReact, FaNodeJs, FaDatabase } from 'react-icons/fa';
import { SiMongodb, SiMysql, SiPostgresql, SiTailwindcss, SiExpress } from 'react-icons/si';

const skills = [
  { 
    icon: <FaReact size={32}/>, 
    label: 'React.js',
    color: 'from-cyan-400 to-blue-500',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/20 hover:border-cyan-500/40'
  },
  { 
    icon: <SiTailwindcss size={32}/>, 
    label: 'TailwindCSS',
    color: 'from-sky-400 to-teal-500',
    bgColor: 'bg-sky-500/10',
    borderColor: 'border-sky-500/20 hover:border-sky-500/40'
  },
  { 
    icon: <FaNodeJs size={32}/>, 
    label: 'Node.js',
    color: 'from-green-400 to-emerald-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/20 hover:border-green-500/40'
  },
  { 
    icon: <SiExpress size={32}/>, 
    label: 'Express',
    color: 'from-gray-400 to-slate-500',
    bgColor: 'bg-gray-500/10',
    borderColor: 'border-gray-500/20 hover:border-gray-500/40'
  },
  { 
    icon: <SiPostgresql size={32}/>, 
    label: 'PostgreSQL',
    color: 'from-blue-400 to-indigo-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20 hover:border-blue-500/40'
  },
  { 
    icon: <SiMysql size={32}/>, 
    label: 'MySQL',
    color: 'from-orange-400 to-amber-500',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/20 hover:border-orange-500/40'
  },
  { 
    icon: <SiMongodb size={32}/>, 
    label: 'MongoDB',
    color: 'from-green-500 to-lime-500',
    bgColor: 'bg-green-600/10',
    borderColor: 'border-green-600/20 hover:border-green-600/40'
  },
  { 
    icon: <FaDatabase size={32}/>, 
    label: 'SQL / NoSQL Design',
    color: 'from-purple-400 to-pink-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/20 hover:border-purple-500/40'
  }
];

export default function Skills() {
  return (
    <div className="w-full">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
        Technical Skills
      </h2>
      
      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`group relative p-6 ${skill.bgColor} backdrop-blur-sm border ${skill.borderColor} rounded-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 cursor-pointer`}
          >
            {/* Gradient Glow Effect */}
            <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-all duration-500`}></div>
            
            {/* Content */}
            <div className="relative z-10 text-center">
              {/* Icon */}
              <div className="mb-4 flex justify-center">
                <div className={`p-3 bg-gradient-to-r ${skill.color} rounded-xl text-white shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                  {skill.icon}
                </div>
              </div>
              
              {/* Label */}
              <h3 className="text-lg font-semibold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
                {skill.label}
              </h3>
              
              {/* Skill Level Indicator */}
              <div className="mt-3 w-full bg-white/10 rounded-full h-1">
                <div 
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 delay-${index * 100}`}
                  style={{ width: `${85 + Math.random() * 15}%` }}
                ></div>
              </div>
            </div>
            
            {/* Corner Accent */}
            <div className={`absolute top-2 right-2 w-2 h-2 bg-gradient-to-r ${skill.color} rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-300`}></div>
          </div>
        ))}
      </div>
      
      {/* Bottom Stats */}
      <div className="mt-16 text-center">
        <div className="flex flex-wrap justify-center gap-8 text-white/60">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm">8+ Technologies</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">⚡</span>
            <span className="text-sm">Full Stack</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🚀</span>
            <span className="text-sm">Production Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}