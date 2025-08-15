import React, { useEffect, useState } from 'react';

export default function Hero() {
  const roles = [
    'Problem Solver',
    'Full‑Stack Developer',
    'Communicator',
    'Creative Designer',
    'UI Specialist',
    'Design‑Led Engineer'
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const maxLen = Math.max(...roles.map(r => r.length));

  useEffect(() => {
    const current = roles[roleIndex];

    // typing speed
    const speed = isDeleting ? 40 : 80;
    const timeout = setTimeout(() => {
      const next = isDeleting
        ? current.substring(0, text.length - 1)
        : current.substring(0, text.length + 1);
      setText(next);

      if (!isDeleting && next === current) {
        // pause before deleting
        setTimeout(() => setIsDeleting(true), 900);
      } else if (isDeleting && next === '') {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  // Function to handle CV download
  // const handleDownloadCV = () => {
  //   // Create a link element and trigger download
  //   const link = document.createElement('a');
  //   link.href = '/cv.pdf'; // Make sure to place your CV PDF file in the public folder
  //   link.download = 'Bhavika_CV.pdf';
  //   document.body.appendChild(link);
  //   link.click();
  //   document.body.removeChild(link);
  // };

  // Function to handle CV download
  const handleDownloadCV = () => {
    // Create a link element and trigger download
    const link = document.createElement('a');
    link.href = '/cv.pdf'; // Make sure to place your CV PDF file in the public folder
    link.download = 'Bhavika_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80" />
          <span className="text-[12px] md:text-sm tracking-wide text-white/70">
            Hi, I'm <span className="text-white font-medium">Bhavika</span> — Full‑Stack Developer
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          <span className="text-white/80">I am a </span>
          <span className="gradient-text gradient-sweep role-container" style={{ minWidth: `${maxLen}ch` }}>
            {text}
            <span className="role-caret" aria-hidden="true">|</span>
          </span>
        </h1>
        <p className="text-white/70 max-w-xl">
          React and Node.js specialist who loves to explore new tools and patterns. I actively explore with
          Generative AI — LLMs, embeddings, RAG, and prompt‑engineering — and keep building AI‑powered
          features and projects, alongside pixel‑perfect UIs, scalable APIs, authentication, databases,
          testing and CI/CD — all deployed to the cloud with performance in mind.
        </p>
        <div className="flex gap-4">
          <button 
            onClick={handleDownloadCV}
            className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-medium hover:from-cyan-300 hover:to-blue-400 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download CV
          </button>
        </div>
      </div>
      
      {/* Professional Photo Section - Shifted to the right */}
      <div className="relative h-96 md:h-[500px] w-80 md:w-96 md:ml-auto md:mr-0">
        {/* Animated background glow */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyan-400/20 via-blue-500/20 to-emerald-400/20 blur-3xl animate-pulse"></div>
        
        {/* Photo container with glassmorphism effect */}
        <div className="photo-container relative h-full w-full border border-white/20 backdrop-blur-sm">
          {/* Professional Photo */}
          <div className="relative h-full w-full">
            <img 
              src="/img.png" 
              alt="Professional portrait of a young woman developer"
              className="profile-photo h-full w-full rounded-3xl"
              style={{
                objectFit: 'contain',
                objectPosition: 'center'
              }}
            />
            
            {/* Subtle overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-3xl"></div>
            
            {/* Floating accent elements */}
            <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full subtle-glow"></div>
            <div className="absolute bottom-6 left-6 w-2 h-2 bg-blue-400 rounded-full gentle-float"></div>
            
            {/* Professional badge */}
            {/* <div className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1">
              <span className="text-xs text-white/80 font-medium">Available for hire</span>
            </div> */}
          </div>
        </div>
        
        {/* Decorative corner accent */}
        <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-cyan-400 rounded-tr-3xl"></div>
        <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-blue-400 rounded-bl-3xl"></div>
      </div>
    </div>
  );
}