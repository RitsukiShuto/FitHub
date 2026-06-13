'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { projectService } from '@/lib/services/project';
import { commitService } from '@/lib/services/commit';
import { Project, Commit } from '@/types';
import { Heatmap } from '@/components/Heatmap';
import { ProjectList } from '@/components/ProjectList';
import { LayoutDashboard, LogOut, User } from 'lucide-react';

interface ProjectWithProgress extends Project {
  commitCount: number;
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [projects, setProjects] = useState<ProjectWithProgress[]>([]);
  const [commits, setCommits] = useState<Commit[]>([]);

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

          const projectsWithProgress = await Promise.all(
            fetchedProjects.map(async (p) => {
              const progress = await projectService.getProjectProgress(p.id);
              return { ...p, commitCount: progress.commitCount };
            })
          );

          setProjects(projectsWithProgress);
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

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-black">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-500 animate-pulse">Loading your fitness data...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50 dark:bg-black">
        <div className="p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <LayoutDashboard className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Welcome to FitHub</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Please log in to view your personalized dashboard and track your progress.
          </p>
          <a href="/" className="inline-block w-full px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25">
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-white">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold hidden sm:block">FitHub Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-full">
              <User className="w-4 h-4" />
              <span className="max-w-[150px] truncate">{user.email}</span>
            </div>
            <button 
              onClick={handleSignOut}
              className="p-2 text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 gap-12">
          {/* Heatmap Section */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">Your Activity</h2>
                <p className="text-gray-500 dark:text-gray-400 text-lg">Visualizing your dedication over the past year.</p>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm text-sm font-semibold">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                {commits.length} Total Sessions
              </div>
            </div>
            <Heatmap commits={commits} />
          </section>

          {/* Projects Section */}
          <section>
            <ProjectList projects={projects} />
          </section>
        </div>
      </main>
      
      {/* Footer / Mobile Nav space */}
      <footer className="py-12 text-center text-sm text-gray-400 border-t border-gray-200 dark:border-gray-800 mt-12">
        <p>&copy; {new Date().getFullYear()} FitHub. Keep pushing your limits.</p>
      </footer>
    </div>
  );
}
