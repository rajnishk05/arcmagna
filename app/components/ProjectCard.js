import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="flip-card w-full max-w-sm">
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <div className={`absolute top-0 w-full h-1 ${project.color} rounded-t-2xl`} />
          <span className="text-[10px] font-bold uppercase tracking-widest text-purple-400 mb-2">{project.category}</span>
          <h3 className="text-2xl font-bold text-white mb-2">{project.name}</h3>
          <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full border border-purple-500 text-purple-300">
            {project.status}
          </span>
        </div>
        <div className="flip-card-back">
          <h4 className="text-lg font-bold text-white mb-2">{project.name}</h4>
          <p className="text-purple-100 text-xs leading-relaxed mb-4">{project.description}</p>
          <button className="px-5 py-2 bg-purple-600 text-white font-bold text-xs rounded-full hover:bg-white hover:text-purple-900 transition-colors">
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;