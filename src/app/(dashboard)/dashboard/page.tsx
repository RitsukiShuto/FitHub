'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { projectService } from '@/lib/services/project';
import { commitService } from '@/lib/services/commit';
import { Project, Commit } from '@/types';
import { Heatmap } from '@/components/Heatmap';
import { ProjectList } from '@/components/ProjectList';
import { LayoutDashboard } from 'lucide-react';
import { useProject } from '@/lib/context/ProjectContext';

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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-500 animate-pulse text-sm">Loading your fitness data...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <LayoutDashboard className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Welcome to FitHub</h1>
        <p className="text-gray-600 mb-8 max-w-md">
          Please log in to view your personalized dashboard and track your progress.
        </p>
        <a href="/" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25">
          Back to Home
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Activity Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">Your Activity</h2>
            <p className="text-gray-500 text-sm">Visualizing your dedication over the past year.</p>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-gray-200 shadow-sm text-xs font-semibold">
            <span className="w-2 h-2 bg-green-500 rounded-full" />
            {commits.length} Total Sessions
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <Heatmap commits={commits} />
        </div>
      </section>

      {/* Projects Section */}
      <section>
        <ProjectList projects={projectsWithProgress} />
      </section>
    </div>
  );
}
