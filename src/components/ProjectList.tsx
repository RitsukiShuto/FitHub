import React from 'react';
import { Project } from '@/types';
import { Target, TrendingUp, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectWithProgress extends Project {
  commitCount: number;
}

interface ProjectListProps {
  projects: ProjectWithProgress[];
}

export const ProjectList: React.FC<ProjectListProps> = ({ projects }) => {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
        <Target className="w-12 h-12 text-slate-300 mb-4" />
        <p className="text-slate-500 font-medium">プロジェクトがまだありません</p>
        <p className="text-slate-400 text-sm mt-1">最初の目標を設定して、トレーニングを開始しましょう。</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          Active Projects
        </h3>
        <span className="text-xs text-slate-500">{projects.length} total</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="group p-5 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <h4 className="font-bold text-slate-900 group-hover:text-black transition-colors">{project.name}</h4>
              </div>
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-sm text-slate-600 mb-6 line-clamp-2 min-h-[40px]">
              {project.goal}
            </p>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-medium text-slate-500">
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
                  Progress
                </span>
                <span className="text-slate-900">{project.commitCount} commits</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-green-500 h-full rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${Math.min((project.commitCount / 12) * 100, 100)}%` }}
                />
              </div>
              <div className="flex justify-between items-center">
                <span className={cn(
                  "text-[10px] px-2 py-0.5 rounded-full font-bold border",
                  project.status === 'active' ? 'bg-green-50 text-green-700 border-green-100' :
                  project.status === 'completed' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                  'bg-slate-50 text-slate-600 border-slate-100'
                )}>
                  {project.status.toUpperCase()}
                </span>
                <p className="text-[10px] text-slate-400">
                  Next milestone: {Math.max(0, 12 - project.commitCount)} commits left
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
