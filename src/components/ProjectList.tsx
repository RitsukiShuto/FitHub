import React from 'react';
import { Project } from '@/types';
import { Target, TrendingUp } from 'lucide-react';

interface ProjectWithProgress extends Project {
  commitCount: number;
}

interface ProjectListProps {
  projects: ProjectWithProgress[];
}

export const ProjectList: React.FC<ProjectListProps> = ({ projects }) => {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-gray-900 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
        <p className="text-gray-500 dark:text-gray-400">No active projects yet.</p>
        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
          Start your first goal
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
        <Target className="w-5 h-5 text-blue-500" />
        Active Projects
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-gray-900 dark:text-white">{project.name}</h4>
              <span className={`text-xs px-2 py-1 rounded-full ${
                project.status === 'active' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' :
                project.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
              }`}>
                {project.status.toUpperCase()}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
              {project.goal}
            </p>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  Progress
                </span>
                <span>{project.commitCount} sessions</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all" 
                  style={{ width: `${Math.min((project.commitCount / 12) * 100, 100)}%` }}
                />
              </div>
              <p className="text-[10px] text-gray-400 text-right">
                {project.commitCount >= 12 ? 'Goal milestone reached!' : `${12 - project.commitCount} more to milestone`}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
