'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { projectService } from '@/lib/services/project';
import { commitService } from '@/lib/services/commit';
import { Project, Commit } from '@/types';
import { Heatmap } from '@/components/Heatmap';
import { ProjectList } from '@/components/ProjectList';
import { LayoutDashboard, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { useProject } from '@/lib/context/ProjectContext';
import Link from 'next/link';

interface ProjectWithProgress extends Project {
  commitCount: number;
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [projectsWithProgress, setProjectsWithProgress] = useState<ProjectWithProgress[]>([]);
  const [commits, setCommits] = useState<Commit[]>([]);
  const { refreshProjects } = useProject();

  useEffect(() => {
    async function loadData() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);

        if (user) {
          const [fetchedProjects, fetchedCommits] = await Promise.all([
            projectService.getProjects(user.id),
            commitService.getCommitsByUser(user.id)
          ]);

          const withProgress = await Promise.all(
            fetchedProjects.map(async (p) => {
              const progress = await projectService.getProjectProgress(p.id);
              return { ...p, commitCount: progress.commitCount };
            })
          );

          setProjectsWithProgress(withProgress);
          setCommits(fetchedCommits);
        }
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
          <p className="text-slate-500 animate-pulse text-sm">Loading your fitness data...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <LayoutDashboard className="w-8 h-8 text-black" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Welcome to FitHub</h1>
        <p className="text-slate-600 mb-8 max-w-md">
          Please log in to view your personalized dashboard and track your progress.
        </p>
        <Link href="/" className="px-6 py-3 bg-black text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg">
          Back to Home
        </Link>
      </div>
    );
  }

  const todayStr = new Date().toISOString().split('T')[0];
  const todayCommit = commits.find(c => new Date(c.date).toISOString().split('T')[0] === todayStr);

  return (
    <div className="space-y-10">
      {/* Top Row: Heatmap and Today's Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Activity</h3>
            <span className="text-xs text-slate-500">{commits.length} sessions in the last year</span>
          </div>
          <Heatmap commits={commits} />
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Today&apos;s Summary</h3>
          {todayCommit ? (
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col h-[180px] justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Workout Complete!</h4>
                  <p className="text-sm text-slate-500">
                    {todayCommit.exercises?.length || 0} exercises recorded today.
                  </p>
                </div>
              </div>
              <Link 
                href={`/dashboard/history`} 
                className="mt-4 flex items-center justify-between text-sm font-medium text-slate-900 hover:text-black group"
              >
                View Details
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col h-[180px] justify-between border-dashed">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-slate-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">No workout yet</h4>
                  <p className="text-sm text-slate-500">
                    You haven&apos;t recorded a session today.
                  </p>
                </div>
              </div>
              <Link 
                href="/commit" 
                className="mt-4 inline-flex items-center justify-center w-full py-2 bg-black text-white rounded-lg text-sm font-bold hover:bg-slate-800 transition-all"
              >
                Log Session
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Projects Section */}
      <section>
        <ProjectList projects={projectsWithProgress} />
      </section>
    </div>
  );
}
