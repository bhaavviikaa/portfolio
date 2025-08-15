import React, { useState } from 'react';
import { Rocket, Zap, Target } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "NPS Education Client Project",
    description: "Comprehensive question paper generation system for teachers with approval workflow. Integrated Python scripts with Node.js backend and PostgreSQL with pgvector for advanced search capabilities.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&h=300&fit=crop",
    technologies: ["React.js", "Node.js", "Python", "PostgreSQL", "pgvector"],
    category: "Client Project",
    status: "Completed",
    features: ["Question Paper Generation", "Teacher Approval System", "Python Integration", ],
    gradient: "from-blue-500 to-indigo-600"
  },
  {
    id: 2,
    title: "Underwriting Inhouse Project",
    description: "Internal underwriting application with React.js frontend and API integration for data fetching and display. Streamlined workflow for processing and analyzing underwriting data.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&h=300&fit=crop",
    technologies: ["React.js", "REST API", "JavaScript", "Bootstrap"],
    category: "Inhouse Project",
    status: "Completed",
    features: ["Data Visualization", "API Integration", "Real-time Updates", "Responsive Design"],
    gradient: "from-green-500 to-emerald-600"
  },
  {
    id: 3,
    title: "LearnEase Educational Platform",
    description: "Complete online educational platform with authentication, live classes, and automated fee management. Built using React.js and React Native for cross-platform compatibility.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=300&fit=crop",
    technologies: ["React.js", "React Native", "Node.js", "MongoDB", "Socket.io"],
    category: "Inhouse Project",
    status: "Completed",
    features: ["Live Classes", "Authentication", "Fee Management", "Cross-Platform", "Assignments"],
    gradient: "from-purple-500 to-pink-600"
  },
  {
    id: 4,
    title: "AI Caption Generator",
    description: "Photo upload platform with AI-powered caption generation and slideshow viewing functionality. Users can upload images and get intelligent captions generated automatically.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=300&fit=crop",
    technologies: ["React.js", "Node.js", "MongoDB", "AI/ML APIs", "Image Processing"],
    category: "Personal Project",
    status: "Completed",
    features: ["AI Caption Generation", "Photo Upload", "Slideshow View", "Image Processing"],
    gradient: "from-cyan-500 to-teal-600"
  },
  {
    id: 5,
    title: "AI PDF Assistant",
    description: "Intelligent PDF assistant allowing users to upload documents and communicate with AI for question-response interactions based on PDF content. Smart document analysis and retrieval.",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&h=300&fit=crop",
    technologies: ["React.js", "Node.js", "AI APIs", "PDF Processing", "NLP"],
    category: "Inhouse Project",
    status: "Completed",
    features: ["PDF Upload", "AI Communication", "Document Analysis", "Smart Q&A"],
    gradient: "from-orange-500 to-red-600"
  },
  {
    id: 6,
    title: "WordPress Ideas Hub",
    description: "Custom WordPress website designed and developed from scratch for exploring and sharing new innovative ideas. Features modern design with user-friendly navigation.",
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=500&h=300&fit=crop",
    technologies: ["WordPress"],
    category: "Personal Project",
    status: "Live",
    features: ["Custom Theme", "Idea Sharing", "User Management", "SEO Optimized"],
    gradient: "from-indigo-500 to-purple-600"
  },
  {
    id: 7,
    title: "EMI Payment Tracker",
    description: "EMI payment tracking system with React.js frontend and API integration for fetching and displaying payment data. Real-time payment status and history management.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&h=300&fit=crop",
    technologies: ["React.js", "REST API", "Chart.js", "Bootstrap"],
    category: "Inhouse Project",
    status: "Completed",
    features: ["Payment Tracking", "Data Visualization", "API Integration", "Report Generation"],
    gradient: "from-yellow-500 to-orange-600"
  },
  {
    id: 8,
    title: "Report Hub Dashboard",
    description: "Comprehensive reporting dashboard with login UI, dashboard interface, and report management. Features download/view reports with year/month filters and intuitive sidebar navigation.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    technologies: ["React.js", "Dashboard UI", "Data Visualization", "Responsive Design"],
    category: "Client Project",
    status: "Completed",
    features: ["Dashboard UI", "Report Management", "Data Filtering", "User Experience Design", "Animations"],
    gradient: "from-pink-500 to-rose-600"
  }
];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  const categories = ['All', 'Client Project', 'Inhouse Project', 'Personal Project'];
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <p className="text-white/70 text-lg max-w-2xl mx-auto">
          Explore my portfolio of diverse projects ranging from educational platforms to AI-powered applications
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
              filter === category
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10 hover:border-white/20'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            className="group relative transition-all duration-500 hover:scale-[1.02] h-full"
            onMouseEnter={() => setHoveredProject(project.id)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            {/* Hover Glow Effect */}
            <div className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-20 rounded-3xl blur-lg transition-all duration-500`}></div>
            
            {/* Project Card */}
            <div className="relative bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden group-hover:border-white/20 transition-all duration-500 h-full flex flex-col">
              
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`}></div>
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'Live' 
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                      : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  }`}>
                    {project.status}
                  </span>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white text-xs font-medium rounded-full border border-white/20">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-8">
                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-white/70 mb-6 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-white/80 mb-3">Key Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white/5 text-white/70 text-sm rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-white/80 mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1 bg-gradient-to-r ${project.gradient} text-white text-sm rounded-lg font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                {/* <div className="flex gap-4">
                  <button className="flex-1 px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-medium rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 group-hover:scale-105">
                    View Details
                  </button>
                  <button className={`px-6 py-3 bg-gradient-to-r ${project.gradient} text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300 group-hover:scale-105`}>
                    Live Demo
                  </button>
                </div> */}
              </div>

              {/* Hover Accent */}
              {hoveredProject === project.id && (
                <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${project.gradient}`}></div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Stats */}
      <div className="mt-16 text-center">
        <div className="inline-block p-6 bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm rounded-2xl border border-white/10">
          <div className="flex flex-wrap justify-center gap-8 text-white/60">
            <div className="flex items-center gap-3">
              <Rocket className="w-5 h-5 text-blue-400" />
              <span className="text-sm font-medium">{projects.length} Projects Completed</span>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="text-sm font-medium">Full Stack Development</span>
            </div>
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-green-400" />
              <span className="text-sm font-medium">Client & Personal Projects</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}