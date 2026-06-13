'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { commitService } from '@/lib/services/commit';
import { Commit } from '@/types';
import { Clock, Calendar, ChevronRight } from 'lucide-react';

export default function HistoryPage() {
  const [loading, setLoading] = useState(true);
  const [commits, setCommits] = useState<Commit[]>([]);

  const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(dateStr));
  };

  const formatTime = (dateStr: string) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(new Date(dateStr));
  };

  useEffect(() => {
    async function loadData() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const fetchedCommits = await commitService.getCommitsByUser(user.id);
          // Sort by date descending
          setCommits(fetchedCommits.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
        }
      } catch (error) {
        console.error('Error loading history:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
      </div>
    );
  }

  if (commits.length === 0) {
    return (
      <div className="bg-white p-12 rounded-xl border border-dashed border-gray-300 text-center">
        <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900">No workout history</h3>
        <p className="text-gray-500">Your past sessions will appear here once you log them.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="relative border-l-2 border-gray-100 ml-4 pl-8 space-y-12">
        {commits.map((commit) => (
          <div key={commit.id} className="relative">
            {/* Timeline dot */}
            <div className="absolute -left-[41px] top-0 w-5 h-5 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-gray-400 rounded-full" />
            </div>

            <div className="flex flex-col md:flex-row md:items-start gap-4">
              <div className="flex-shrink-0 w-32">
                <p className="text-sm font-bold text-gray-900">
                  {formatDate(commit.date)}
                </p>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3" />
                  {formatTime(commit.date)}
                </p>
              </div>

              <div className="flex-1 bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:border-black transition-colors group cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-gray-900 group-hover:text-black">
                      {commit.exercises?.length || 0} Exercises Completed
                    </h4>
                    {commit.notes && (
                      <p className="text-sm text-gray-600 mt-1 line-clamp-1 italic">
                        "{commit.notes}"
                      </p>
                    )}
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-black transition-colors" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-8">
                  {commit.exercises?.slice(0, 4).map((ex) => (
                    <div key={ex.id} className="flex items-center justify-between text-sm">
                      <span className="text-gray-700 font-medium">{ex.name}</span>
                      <span className="text-gray-500">
                        {ex.sets} × {ex.reps} {ex.weight ? `@ ${ex.weight}kg` : ''}
                      </span>
                    </div>
                  ))}
                  {(commit.exercises?.length || 0) > 4 && (
                    <p className="text-xs text-gray-400 mt-1">
                      + {(commit.exercises?.length || 0) - 4} more exercises
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
