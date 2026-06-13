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
    if (!dayCommits || dayCommits.length === 0) return 'bg-gray-100 dark:bg-gray-800';

    // Calculate intensity based on total exercises/sets
    const totalExercises = dayCommits.reduce((sum, c) => sum + (c.exercises?.length || 0), 0);
    const totalSets = dayCommits.reduce((sum, c) => 
      sum + (c.exercises?.reduce((s, e) => s + (e.sets || 0), 0) || 0), 0
    );

    const score = totalExercises + (totalSets / 2);

    if (score === 0) return 'bg-gray-100 dark:bg-gray-800';
    if (score < 3) return 'bg-green-200 dark:bg-green-900';
    if (score < 6) return 'bg-green-400 dark:bg-green-700';
    if (score < 10) return 'bg-green-600 dark:bg-green-500';
    return 'bg-green-800 dark:bg-green-300';
  };

  const monthLabels = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  return (
    <div className="flex flex-col gap-2 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-x-auto">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Workout Consistency</h3>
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
      <div className="flex justify-between items-center mt-2 text-xs text-gray-400">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-sm bg-gray-100 dark:bg-gray-800" />
          <div className="w-3 h-3 rounded-sm bg-green-200 dark:bg-green-900" />
          <div className="w-3 h-3 rounded-sm bg-green-400 dark:bg-green-700" />
          <div className="w-3 h-3 rounded-sm bg-green-600 dark:bg-green-500" />
          <div className="w-3 h-3 rounded-sm bg-green-800 dark:bg-green-300" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
};
