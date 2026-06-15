'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useProject } from '@/lib/context/ProjectContext';
import { commitService } from '@/lib/services/commit';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Trash2, Save, ArrowLeft, History } from 'lucide-react';

interface ExerciseFormState {
  name: string;
  weight: string;
  reps: string;
  sets: string;
  hint: string | null;
}

export default function CommitPage() {
  const router = useRouter();
  const { activeProject, projects, setActiveProject } = useProject();
  const [exercises, setExercises] = useState<ExerciseFormState[]>([
    { name: '', weight: '', reps: '', sets: '', hint: null }
  ]);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
      } else {
        router.push('/');
      }
    }
    getUser();
  }, [router]);

  const addExercise = () => {
    setExercises([...exercises, { name: '', weight: '', reps: '', sets: '', hint: null }]);
  };

  const removeExercise = (index: number) => {
    if (exercises.length > 1) {
      setExercises(exercises.filter((_, i) => i !== index));
    }
  };

  const updateExercise = (index: number, field: keyof ExerciseFormState, value: string) => {
    const newExercises = [...exercises];
    newExercises[index] = { ...newExercises[index], [field]: value };
    setExercises(newExercises);

    if (field === 'name' && value.length > 2 && userId) {
      fetchHint(index, value);
    }
  };

  const fetchHint = async (index: number, name: string) => {
    if (!userId) return;
    try {
      const lastPerf = await commitService.getLatestPerformance(userId, name);
      if (lastPerf) {
        const hint = `Prev: ${lastPerf.weight}kg x ${lastPerf.reps} (${lastPerf.sets} sets)`;
        setExercises(prev => {
          const updated = [...prev];
          if (updated[index] && updated[index].name === name) {
            updated[index] = { ...updated[index], hint };
          }
          return updated;
        });
      }
    } catch (error) {
      console.error('Error fetching hint:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !activeProject) {
      alert('Please select a project first.');
      return;
    }

    setIsSubmitting(true);
    try {
      await commitService.recordCommit(userId, {
        project_id: activeProject.id,
        date: new Date().toISOString(),
        notes,
        exercises: exercises.map(ex => ({
          name: ex.name,
          weight: ex.weight ? parseFloat(ex.weight) : undefined,
          reps: ex.reps ? parseInt(ex.reps) : undefined,
          sets: ex.sets ? parseInt(ex.sets) : undefined,
        })).filter(ex => ex.name.trim() !== ''),
      });
      router.push('/dashboard');
    } catch (error) {
      console.error('Error recording commit:', error);
      alert('Failed to record commit');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">New Commit</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Session Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Project</label>
              <select 
                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={activeProject?.id || ''}
                onChange={(e) => {
                  const project = projects.find(p => p.id === e.target.value);
                  if (project) setActiveProject(project);
                }}
                required
              >
                <option value="" disabled>Select a project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Commit Message / Notes</label>
              <textarea
                className="flex min-h-[100px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="What did you achieve today?"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Exercises</h2>
            <Button type="button" variant="outline" size="sm" onClick={addExercise} className="gap-2">
              <Plus className="h-4 w-4" /> Add Exercise
            </Button>
          </div>

          {exercises.map((ex, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="grid gap-4 md:grid-cols-12 items-end">
                  <div className="md:col-span-5 space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Exercise Name</label>
                    <Input
                      placeholder="e.g. Bench Press"
                      value={ex.name}
                      onChange={(e) => updateExercise(index, 'name', e.target.value)}
                      required
                    />
                    {ex.hint && (
                      <p className="text-[11px] text-green-600 font-medium flex items-center gap-1 mt-1">
                        <History className="h-3 w-3" /> {ex.hint}
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Weight (kg)</label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={ex.weight}
                      onChange={(e) => updateExercise(index, 'weight', e.target.value)}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Reps</label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={ex.reps}
                      onChange={(e) => updateExercise(index, 'reps', e.target.value)}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sets</label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={ex.sets}
                      onChange={(e) => updateExercise(index, 'sets', e.target.value)}
                    />
                  </div>
                  <div className="md:col-span-1 flex justify-end">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-slate-400 hover:text-red-600 h-10 w-10"
                      onClick={() => removeExercise(index)}
                      disabled={exercises.length === 1}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-end gap-4 pt-4 border-t border-slate-100">
          <Button type="button" variant="ghost" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" className="gap-2 bg-black text-white hover:bg-slate-800 px-8" disabled={isSubmitting}>
            <Save className="h-4 w-4" />
            {isSubmitting ? 'Committing...' : 'Commit Workout'}
          </Button>
        </div>
      </form>
    </div>
  );
}
