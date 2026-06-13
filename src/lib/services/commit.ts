import { supabase } from '../supabase';
import { Commit, CreateCommitInput, Exercise } from '@/types';

export const commitService = {
  async recordCommit(userId: string, input: CreateCommitInput): Promise<Commit> {
    // Validation
    if (!input.exercises || input.exercises.length === 0) {
      throw new Error('Workout record cannot be empty');
    }

    for (const exercise of input.exercises) {
      if (exercise.weight !== undefined && exercise.weight < 0) {
        throw new Error('Weight cannot be negative');
      }
      if (exercise.reps !== undefined && exercise.reps < 0) {
        throw new Error('Reps cannot be negative');
      }
      if (exercise.sets !== undefined && exercise.sets < 0) {
        throw new Error('Sets cannot be negative');
      }
    }

    // Insert commit
    const { data: commit, error: commitError } = await supabase
      .from('commits')
      .insert([
        {
          user_id: userId,
          project_id: input.project_id,
          date: input.date,
          notes: input.notes,
        },
      ])
      .select()
      .single();

    if (commitError) {
      throw new Error(commitError.message);
    }

    // Insert exercises
    const exercisesToInsert = input.exercises.map((ex) => ({
      commit_id: commit.id,
      name: ex.name,
      weight: ex.weight,
      reps: ex.reps,
      sets: ex.sets,
    }));

    const { data: exercises, error: exercisesError } = await supabase
      .from('exercises')
      .insert(exercisesToInsert)
      .select();

    if (exercisesError) {
      // Cleanup: we might want to delete the commit if exercises fail to insert
      // but Supabase doesn't have transactions in the JS client easily without RPC.
      // For this task, we'll just throw.
      throw new Error(exercisesError.message);
    }

    return {
      ...commit,
      exercises,
    };
  },

  async getCommitById(commitId: string): Promise<Commit | null> {
    const { data, error } = await supabase
      .from('commits')
      .select(`
        *,
        exercises (*)
      `)
      .eq('id', commitId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // Not found
      throw new Error(error.message);
    }

    return data;
  },

  async updateCommitAdvice(commitId: string, advice: string): Promise<void> {
    const { error } = await supabase
      .from('commits')
      .update({ ai_feedback: advice })
      .eq('id', commitId);

    if (error) {
      throw new Error(error.message);
    }
  },

  async getCommitsByProject(projectId: string): Promise<Commit[]> {
    const { data, error } = await supabase
      .from('commits')
      .select(`
        *,
        exercises (*)
      `)
      .eq('project_id', projectId)
      .order('date', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data || [];
  },

  async getCommitsByUser(userId: string): Promise<Commit[]> {
    const { data, error } = await supabase
      .from('commits')
      .select(`
        *,
        exercises (*)
      `)
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data || [];
  },

  async getLatestPerformance(userId: string, exerciseName: string): Promise<Exercise | null> {
    const { data, error } = await supabase
      .from('exercises')
      .select(`
        *,
        commits!inner (
          user_id,
          date
        )
      `)
      .eq('commits.user_id', userId)
      .eq('name', exerciseName)
      .order('date', { foreignTable: 'commits', ascending: false })
      .limit(1);

    if (error) {
      throw new Error(error.message);
    }

    return data && data.length > 0 ? data[0] : null;
  },
};
