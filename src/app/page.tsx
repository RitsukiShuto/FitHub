'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';
import { Heatmap } from '@/components/Heatmap';
import { Commit } from '@/types';
import { Github, Chrome } from 'lucide-react';

export default function Home() {
  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });
  };

  // Mock commits for the landing page preview
  const mockCommits: Commit[] = [
    { 
      id: '1', 
      date: new Date(Date.now() - 86400000 * 2).toISOString(), 
      project_id: 'p1', 
      user_id: 'u1', 
      created_at: '', 
      exercises: [
        { id: 'e1', commit_id: '1', name: 'Bench Press', sets: 5, created_at: '' },
        { id: 'e2', commit_id: '1', name: 'Squat', sets: 3, created_at: '' }
      ] 
    },
    { 
      id: '2', 
      date: new Date(Date.now() - 86400000 * 5).toISOString(), 
      project_id: 'p1', 
      user_id: 'u1', 
      created_at: '', 
      exercises: [
        { id: 'e3', commit_id: '2', name: 'Deadlift', sets: 5, created_at: '' }
      ] 
    },
    { 
      id: '3', 
      date: new Date(Date.now() - 86400000 * 10).toISOString(), 
      project_id: 'p1', 
      user_id: 'u1', 
      created_at: '', 
      exercises: [
        { id: 'e4', commit_id: '3', name: 'Pull Ups', sets: 4, created_at: '' },
        { id: 'e5', commit_id: '3', name: 'Push Ups', sets: 4, created_at: '' }
      ] 
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white py-4">
        <div className="container mx-auto flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Github className="h-8 w-8" />
            <span className="text-xl font-bold tracking-tight">FitHub</span>
          </div>
          <Button variant="outline" size="sm" onClick={handleGoogleLogin}>
            Sign in
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Hero Section */}
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl font-extrabold tracking-tight lg:text-6xl">
              トレーニングを、<br />
              <span className="text-green-600">コミットしよう。</span>
            </h1>
            <p className="text-xl text-slate-600">
              FitHubはエンジニアのためのフィットネス管理ツールです。<br />
              日々のトレーニングを「コミット」として記録し、芝を育てましょう。
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2" onClick={handleGoogleLogin}>
                <Chrome className="h-5 w-5" />
                Googleで始める
              </Button>
              <Button size="lg" variant="outline">
                詳細を見る
              </Button>
            </div>
          </div>

          {/* Feature Preview */}
          <div className="flex flex-col gap-6">
            <Card className="overflow-hidden border-slate-200 shadow-xl">
              <div className="bg-slate-900 p-4 font-mono text-sm text-slate-300">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <div className="mt-4 space-y-1">
                  <p><span className="text-blue-400">commit</span> -m <span className="text-green-400">&quot;Bench Press day: 100kg achieved!&quot;</span></p>
                  <p className="text-slate-500"># Exercises:</p>
                  <p>- Bench Press: 100kg x 5 sets</p>
                  <p>- Incline DB Press: 32kg x 3 sets</p>
                  <p>- Cable Crossovers: 15kg x 3 sets</p>
                  <p className="mt-2 text-green-400">Success: 3 exercises committed to &apos;Road to 100kg&apos;</p>
                </div>
              </div>
            </Card>

            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-green-400 to-blue-500 opacity-20 blur" />
              <div className="relative">
                <Heatmap commits={mockCommits} />
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-32 grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-700">
              <Github className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold">草を生やす</h3>
            <p className="text-slate-600">
              トレーニングの継続を視覚化。サボると芝が枯れてしまいます。
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
              <Chrome className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold">AIアドバイス</h3>
            <p className="text-slate-600">
              コミットごとにAIがあなたのトレーニングを分析し、最適なアドバイスを提供。
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-700">
              <Card className="h-6 w-6 border-none bg-transparent shadow-none">
                <div className="h-full w-full rounded border-2 border-current" />
              </Card>
            </div>
            <h3 className="text-lg font-bold">目標管理（Project）</h3>
            <p className="text-slate-600">
              「3ヶ月でベンチ100kg」などの具体的なプロジェクトを立ち上げ、管理できます。
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-32 border-t border-slate-200 bg-white py-12">
        <div className="container mx-auto px-4 text-center text-slate-500">
          <p>© 2024 FitHub.トレーニングを、コミットしよう。</p>
        </div>
      </footer>
    </div>
  );
}
