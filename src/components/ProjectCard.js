import React from 'react';

export default function ProjectCard({ title, description, tags, link }) {
  return (
    <a href={link} className="card block hover:shadow-lg">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-white/80 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((t, i) => (
          <span key={i} className="px-2 py-1 rounded-lg bg-white/10 text-sm">{t}</span>
        ))}
      </div>
    </a>
  );
}
