import React from 'react';
import { Commit } from '@/types';

interface HeatmapProps {
  commits: Commit[];
}

export const Heatmap: React.FC<HeatmapProps> = ({ commits }) => {
  // Map commits by date for easy lookup
  const commitsByDate = commits.reduce((acc, commit) => {
    const dateStr = new Date(commit.date).toISOString().split('T')[0];
    if (!acc[dateStr]) {
      acc[dateStr] = [];
    }
    acc[dateStr].push(commit);
    return acc;
  }, {} as Record<string, Commit[]>);

  // Generate last 12 months of dates
  const today = new Date();
  const startDate = new Date();
  startDate.setFullYear(today.getFullYear() - 1);
  startDate.setDate(startDate.getDate() - startDate.getDay()); // Start at the beginning of the week

  const weeks: string[][] = [];
  let currentWeek: string[] = [];
  const iterDate = new Date(startDate);

  while (iterDate <= today || currentWeek.length > 0) {
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    
    if (iterDate > today && currentWeek.length === 0) break;

    if (iterDate <= today) {
      currentWeek.push(iterDate.toISOString().split('T')[0]);
      iterDate.setDate(iterDate.getDate() + 1);
    } else {
      currentWeek.push(''); // Padding for the last week
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push('');
    weeks.push(currentWeek);
  }

  const getIntensityClass = (dateStr: string) => {
    if (!dateStr) return 'bg-transparent';
    const dayCommits = commitsByDate[dateStr];
    if (!dayCommits || dayCommits.length === 0) return 'bg-[#ebedf0]';

    // Calculate intensity based on total exercises/sets
    const totalExercises = dayCommits.reduce((sum, c) => sum + (c.exercises?.length || 0), 0);
    const totalSets = dayCommits.reduce((sum, c) => 
      sum + (c.exercises?.reduce((s, e) => s + (e.sets || 0), 0) || 0), 0
    );

    const score = totalExercises + (totalSets / 2);

    if (score === 0) return 'bg-[#ebedf0]';
    if (score < 3) return 'bg-[#9be9a8]';
    if (score < 6) return 'bg-[#40c463]';
    if (score < 10) return 'bg-[#30a14e]';
    return 'bg-[#216e39]';
  };

  const monthLabels = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  return (
    <div className="flex flex-col gap-2 p-4 bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
      <h3 className="text-sm font-medium text-slate-500">Workout Consistency</h3>
      <div className="flex gap-1">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((dateStr, dayIndex) => (
              <div
                key={`${weekIndex}-${dayIndex}`}
                title={dateStr || undefined}
                className={`w-3 h-3 rounded-sm ${getIntensityClass(dateStr)}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center mt-2 text-xs text-slate-400">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-sm bg-[#ebedf0]" />
          <div className="w-3 h-3 rounded-sm bg-[#9be9a8]" />
          <div className="w-3 h-3 rounded-sm bg-[#40c463]" />
          <div className="w-3 h-3 rounded-sm bg-[#30a14e]" />
          <div className="w-3 h-3 rounded-sm bg-[#216e39]" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
};
