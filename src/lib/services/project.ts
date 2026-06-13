import { supabase } from '../supabase';
import { Project, CreateProjectInput } from '@/types';

export const projectService = {
  async createProject(userId: string, input: CreateProjectInput): Promise<Project> {
    const { data, error } = await supabase
      .from('projects')
      .insert([
        {
          user_id: userId,
          name: input.name,
          description: input.description,
          goal: input.goal,
          status: 'active',
        },
      ])
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  async getProjects(userId: string): Promise<Project[]> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data || [];
  },

  async getProjectById(projectId: string): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', projectId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null; // Not found
      throw new Error(error.message);
    }

    return data;
  },

  async getProjectProgress(projectId: string): Promise<{ commitCount: number }> {
    const { count, error } = await supabase
      .from('commits')
      .select('*', { count: 'exact', head: true })
      .eq('project_id', projectId);

    if (error) {
      throw new Error(error.message);
    }

    return {
      commitCount: count || 0,
    };
  },
};
