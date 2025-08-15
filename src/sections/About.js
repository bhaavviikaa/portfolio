import React, { useState, useEffect } from 'react';
import { Bot, MessageCircle, Puzzle, Rocket, Lightbulb, Palette, Hand, Sparkles } from 'lucide-react';

export default function About() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e) => {
      const rect = e.currentTarget?.getBoundingClientRect();
      if (rect) {
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const container = document.getElementById('about-container');
    container?.addEventListener('mousemove', handleMouseMove);
    
    return () => container?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const skills = [
    {
      title: "Gen AI Integration",
      description: "Seamlessly weaving artificial intelligence into user experiences, creating intelligent applications that adapt and learn.",
      icon: Bot,
      color: "from-blue-400 to-cyan-400",
      delay: "delay-100"
    },
    {
      title: "Communication Skills",
      description: "Bridging the gap between complex technical concepts and clear, actionable insights for teams and clients.",
      icon: MessageCircle,
      color: "from-green-400 to-emerald-400",
      delay: "delay-200"
    },
    {
      title: "Problem Solver",
      description: "Transforming challenging requirements into elegant solutions through analytical thinking and innovative approaches.",
      icon: Puzzle,
      color: "from-purple-400 to-pink-400",
      delay: "delay-300"
    },
    {
      title: "Website Development",
      description: "Crafting responsive, performant web applications with modern frameworks and cutting-edge technologies.",
      icon: Rocket,
      color: "from-orange-400 to-red-400",
      delay: "delay-400"
    },
    {
      title: "Creative Thinker",
      description: "Combining artistic vision with technical expertise to deliver experiences that inspire and engage users.",
      icon: Lightbulb,
      color: "from-yellow-400 to-orange-400",
      delay: "delay-500"
    },
    {
      title: "UI Specialist",
      description: "Designing intuitive interfaces that tell stories, guide users naturally, and create memorable digital journeys.",
      icon: Palette,
      color: "from-pink-400 to-purple-400",
      delay: "delay-600"
    }
  ];

  return (
    <div 
      id="about-container"
      className="relative min-h-screen overflow-hidden"
      style={{
        background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`
      }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Orbs */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-32 h-32 rounded-full opacity-20 animate-bounce`}
            style={{
              background: `linear-gradient(45deg, ${['#3B82F6', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'][i]}, transparent)`,
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 2) * 30}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.5}s`
            }}
          />
        ))}
        
        {/* Particle Effects */}
        {[...Array(20)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full opacity-30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-8">
        {/* Header Section with Advanced Animations */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <div className="relative inline-block">
            <h2 className="text-6xl md:text-8xl font-black mb-6 relative">
              <span className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                About Me
              </span>
              <span className="relative bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            
            {/* Animated Underline */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse">
              <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-500 animate-ping"></div>
            </div>
          </div>
          
          {/* Typing Effect Description */}
          <div className="max-w-4xl mx-auto space-y-4">
            <p className="text-2xl md:text-3xl text-white/90 leading-relaxed font-light">
              <Hand className="inline-block w-8 h-8 animate-bounce mr-2" /> I'm a full-stack developer passionate about creating 
              <span className="text-blue-300 font-medium">
                <br/> exceptional digital experiences
              </span>
            </p>
            <p className="text-xl text-white/80 leading-relaxed">
              Specializing in <strong className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">AI-powered solutions</strong> and 
              <strong className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400"> modern web technologies</strong>
            </p>
          </div>
        </div>

        {/* Skills Grid with Staggered Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <div 
                key={index}
                className={`group relative transition-all duration-700 ${skill.delay} ${
                  isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'
                }`}
              >
                {/* Card Container with 3D Effect */}
                <div className="relative p-8 h-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 hover:border-white/40 transition-all duration-500 transform hover:scale-105 hover:-rotate-1 hover:shadow-2xl hover:shadow-blue-500/25">
                  
                  {/* Animated Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-20 rounded-3xl transition-all duration-500 animate-gradient-x`}></div>
                  
                  {/* Glowing Border Effect */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${skill.color} p-[2px] animate-spin-slow`}>
                      <div className="h-full w-full rounded-3xl bg-slate-900/90 backdrop-blur-xl"></div>
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    {/* Animated Icon */}
                    <div className="mb-6 transform group-hover:rotate-12 transition-all duration-500 filter group-hover:drop-shadow-lg">
                      <IconComponent 
                        className="w-16 h-16 text-white/80 group-hover:text-white animate-bounce" 
                        style={{ animationDelay: `${index * 0.1}s` }}
                      />
                    </div>
                    
                    {/* Title with Gradient */}
                    <h3 className={`text-2xl font-bold mb-4 transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${skill.color}`}>
                      {skill.title}
                    </h3>
                    
                    {/* Description with Slide Effect */}
                    <p className="text-white/70 leading-relaxed transform transition-all duration-300 group-hover:text-white/90 group-hover:translate-x-2">
                      {skill.description}
                    </p>
                    
                    {/* Progress Bar Animation */}
                    <div className="mt-6 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-r ${skill.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA with Pulse Animation */}
        <div className={`text-center mt-20 transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <div className="relative inline-block p-8 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 rounded-2xl border border-white/20 backdrop-blur-xl">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-cyan-500/30 rounded-2xl opacity-0 animate-pulse"></div>
            
            <p className="relative text-2xl text-white/90 font-light">
              <Sparkles className="inline-block w-8 h-8 animate-spin mr-3" />
              Ready to build something amazing together?
              <Sparkles className="inline-block w-8 h-8 animate-spin ml-3" />
            </p>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-blue-500 rounded-full opacity-50 animate-ping"></div>
            <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-purple-500 rounded-full opacity-50 animate-ping" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>

      {/* Custom CSS Animations */}
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
          background-size: 200% 200%;
        }
        
        .animate-spin-slow {
          animation: spin-slow 4s linear infinite;
        }
      `}</style>
    </div>
  );
}