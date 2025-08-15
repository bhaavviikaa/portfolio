import React, { useState, useEffect } from 'react';
import { Mail, Phone, Linkedin, Zap, Rocket, Lightbulb, Target, Sparkles, Monitor, Palette, Hand, Award } from 'lucide-react';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeMethod, setActiveMethod] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleEmailClick = () => {
    const subject = "Freelance Project Inquiry";
    const body = `Hi Bhavika,

I have a project idea and would love to discuss it with you.

Project Details:
- 
- 

Timeline: 
Budget: 

Looking forward to hearing from you!

Best regards`;
    
    window.location.href = `mailto:bhavikahotwani2025@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCallClick = () => {
    window.location.href = "tel:+916354444061";
  };

  const handleLinkedInClick = () => {
    window.open("https://www.linkedin.com/in/bhavika-developer/", "_blank", "noopener,noreferrer");
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      description: "Get a response within 24 hours",
      action: "Send Email",
      onClick: handleEmailClick,
      color: "from-blue-400 to-cyan-400",
      shadowColor: "shadow-blue-500/20",
      detail: "bhavikahotwani2025@gmail.com"
    },
    {
      icon: Phone,
      title: "Call",
      description: "Let's discuss your project directly",
      action: "Call Now",
      onClick: handleCallClick,
      color: "from-green-400 to-emerald-400",
      shadowColor: "shadow-green-500/20",
      detail: "+91 6354444061"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      description: "Connect professionally",
      action: "View Profile",
      onClick: handleLinkedInClick,
      color: "from-purple-400 to-pink-400",
      shadowColor: "shadow-purple-500/20",
      detail: "bhavika-developer"
    }
  ];

  const features = [
    { icon: Zap, text: "Quick Response" },
    { icon: Rocket, text: "Remote Work Ready" },
    { icon: Lightbulb, text: "Creative Solutions" },
    { icon: Target, text: "Goal Oriented" }
  ];

  const floatingIcons = [Sparkles, Monitor, Palette, Zap, Rocket, Lightbulb];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingIcons.map((IconComponent, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 2}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          >
            <IconComponent className="w-6 h-6 text-white/10" />
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        {/* Hero Section */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="inline-block mb-6">
            <Hand className="w-16 h-16 text-white/80 animate-bounce-slow" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent leading-tight">
            Let's Create Something
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mt-2">
              Extraordinary
            </span>
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-10">
            Ready to bring your vision to life? I specialize in building beautiful, 
            functional solutions that make a difference. Let's discuss your next project!
          </p>
          
          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:border-white/30 hover:bg-white/10 hover:scale-105 transition-all duration-300 group cursor-pointer"
                >
                  <IconComponent className="w-5 h-5 text-white/80 group-hover:scale-125 transition-transform duration-300" />
                  <span className="text-white/90 font-medium group-hover:text-white transition-colors duration-300">
                    {feature.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Methods - Modern List Style */}
        <div className="max-w-4xl mx-auto">
          <div className={`mb-16 transition-all duration-800 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <h2 className="text-3xl font-bold text-center mb-4 text-white">
              Choose Your Preferred Way to Connect
            </h2>
            <p className="text-center text-white/70 mb-12">
              Every conversation starts with a simple click
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
              {contactMethods.map((method, index) => {
                const IconComponent = method.icon;
                return (
                  <div
                    key={index}
                    className={`transition-all duration-700 delay-${index * 150} ${
                      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                    }`}
                  >
                    {/* Modern Glassmorphism Container */}
                    <div className="relative group cursor-pointer">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl opacity-0 group-hover:opacity-100 blur-lg transition-all duration-500"></div>
                      
                      <div className="relative bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 group-hover:border-white/20 group-hover:bg-slate-800/50 transition-all duration-300">
                        
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                          {/* Left Side - Icon & Info */}
                          <div className="flex items-center gap-6 flex-1">
                            {/* Icon Container */}
                            <div className="relative">
                              <div className={`absolute inset-0 bg-gradient-to-r ${method.color} rounded-2xl opacity-20 group-hover:opacity-40 blur-md transition-all duration-300`}></div>
                              <div className="relative w-20 h-20 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-all duration-300">
                                <IconComponent className="w-8 h-8 text-white/80" />
                              </div>
                            </div>
                            
                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3 mb-3">
                                <h3 className="text-2xl font-bold text-white">
                                  {method.title}
                                </h3>
                                <div className={`h-px flex-1 bg-gradient-to-r ${method.color} opacity-30`}></div>
                              </div>
                              <p className="text-white/80 mb-2 text-lg">
                                {method.description}
                              </p>
                              <div className="flex items-center gap-2 text-white/60">
                                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${method.color}`}></div>
                                <span className="text-sm font-medium">{method.detail}</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* Right Side - Action Button */}
                          <div className="flex-shrink-0">
                            <button
                              onClick={method.onClick}
                              className={`relative px-8 py-4 bg-gradient-to-r ${method.color} text-white font-semibold rounded-2xl group-hover:shadow-2xl transition-all duration-300 overflow-hidden`}
                            >
                              <span className="relative z-10 flex items-center gap-3">
                                {method.action}
                                <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                                  →
                                </span>
                              </span>
                              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom CTA Section */}
          <div className={`text-center transition-all duration-800 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            
            {/* Glassmorphism Container */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/30 via-blue-500/30 to-purple-500/30 rounded-3xl opacity-75 blur-lg group-hover:opacity-100 transition-all duration-500"></div>
              
              <div className="relative bg-slate-900/60 backdrop-blur-xl border border-white/20 rounded-3xl p-10">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <Rocket className="w-10 h-10 text-white/80 animate-bounce-slow" />
                  <h3 className="text-3xl font-bold text-white">Ready to Start Your Project?</h3>
                  <Sparkles className="w-10 h-10 text-white/80 animate-bounce-slow" style={{ animationDelay: '0.5s' }} />
                </div>
                
                <p className="text-white/80 text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
                  Transform your ideas into reality. Whether it's a web app, mobile solution, 
                  or custom software, let's build something amazing together.
                </p>
                
                <div className="flex flex-col sm:flex-row justify-center gap-6">
                  <button
                    onClick={handleEmailClick}
                    className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-2xl hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      <Mail className="w-5 h-5" />
                      Start with Email
                      <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </span>
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                  
                  <button
                    onClick={handleCallClick}
                    className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-2xl hover:shadow-2xl hover:shadow-green-500/25 transition-all duration-300 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      <Phone className="w-5 h-5" />
                      Quick Call
                      <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </span>
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </div>
                
                {/* Trust Indicators */}
                <div className="flex justify-center items-center gap-8 mt-8 text-white/60">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm">Available Now</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm">24h Response</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    <span className="text-sm">Quality Guaranteed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
            opacity: 0.5;
          }
          50% { 
            transform: translateY(-12px) rotate(5deg); 
            opacity: 1;
          }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes pulse-gentle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.02); }
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        
        .animate-pulse-gentle {
          animation: pulse-gentle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}