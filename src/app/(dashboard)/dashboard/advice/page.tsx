'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { commitService } from '@/lib/services/commit';
import { Commit } from '@/types';
import { Lightbulb, Calendar, BrainCircuit } from 'lucide-react';

export default function AdvicePage() {
  const [loading, setLoading] = useState(true);
  const [adviceCommits, setAdviceCommits] = useState<Commit[]>([]);

  const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(dateStr));
  };

  useEffect(() => {
    async function loadData() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const fetchedCommits = await commitService.getCommitsByUser(user.id);
          // Filter only commits with feedback and sort by date descending
          const filtered = fetchedCommits
            .filter(c => c.ai_feedback && c.ai_feedback.trim() !== '')
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
          setAdviceCommits(filtered);
        }
      } catch (error) {
        console.error('Error loading AI advice:', error);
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

  if (adviceCommits.length === 0) {
    return (
      <div className="bg-white p-12 rounded-xl border border-dashed border-slate-300 text-center">
        <BrainCircuit className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-slate-900">No AI coaching yet</h3>
        <p className="text-slate-500">Log more sessions to receive personalized feedback and strategic advice.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="relative border-l-2 border-slate-100 ml-4 pl-8 space-y-12">
        {adviceCommits.map((commit) => (
          <div key={commit.id} className="relative">
            {/* Timeline dot */}
            <div className="absolute -left-[41px] top-0 w-5 h-5 bg-white border-2 border-slate-200 rounded-full flex items-center justify-center">
              <Lightbulb className="w-3 h-3 text-slate-400" />
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900">
                  {formatDate(commit.date)}
                </span>
                <span className="text-xs text-slate-400">— Strategic Feedback</span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 relative overflow-hidden">
                {/* Decorative background icon */}
                <BrainCircuit className="absolute -right-4 -bottom-4 w-24 h-24 text-slate-900/5 rotate-12" />
                
                <div className="relative z-10">
                  <div className="prose prose-sm prose-slate max-w-none">
                    <p className="text-slate-800 leading-relaxed whitespace-pre-wrap">
                      {commit.ai_feedback}
                    </p>
                  </div>
                  
                  <div className="mt-6 flex items-center gap-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-5 h-5 rounded-full bg-slate-100 border-2 border-white" />
                      ))}
                    </div>
                    <span>AI Analysis Complete</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
