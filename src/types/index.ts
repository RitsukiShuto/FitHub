export interface Profile {
  id: string;
  updated_at?: string;
  username?: string;
  full_name?: string;
  avatar_url?: string;
}

export interface Project {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  goal: string;
  status: 'active' | 'completed' | 'archived';
  created_at: string;
}

export interface Commit {
  id: string;
  project_id: string;
  user_id: string;
  date: string;
  notes?: string;
  ai_feedback?: string;
  created_at: string;
  exercises?: Exercise[];
}

export interface Exercise {
  id: string;
  commit_id: string;
  name: string;
  weight?: number;
  reps?: number;
  sets?: number;
  created_at: string;
}

export type CreateProjectInput = Omit<Project, 'id' | 'created_at' | 'user_id' | 'status'>;
export type CreateCommitInput = Omit<Commit, 'id' | 'created_at' | 'user_id' | 'ai_feedback' | 'exercises'> & {
  exercises: Omit<Exercise, 'id' | 'created_at' | 'commit_id'>[];
};
