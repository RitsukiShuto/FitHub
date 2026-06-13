import { describe, it, expect, vi, beforeEach } from 'vitest';
import { projectService } from '../project';
import { supabase } from '../../supabase';

// Mock Supabase client
vi.mock('../../supabase', () => ({
  supabase: {
    from: vi.fn(),
  },
}));

describe('projectService', () => {
  const userId = 'user-123';
  const mockProject = {
    id: 'proj-123',
    user_id: userId,
    name: 'Test Project',
    goal: 'Test Goal',
    status: 'active',
    created_at: new Date().toISOString(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates a project successfully', async () => {
    const fromMock = vi.mocked(supabase.from);
    const insertMock = vi.fn().mockReturnThis();
    const selectMock = vi.fn().mockReturnThis();
    const singleMock = vi.fn().mockResolvedValue({ data: mockProject, error: null });

    fromMock.mockReturnValue({
      insert: insertMock,
      select: selectMock,
      single: singleMock,
    } as any);

    const input = { name: 'Test Project', goal: 'Test Goal' };
    const result = await projectService.createProject(userId, input);

    expect(fromMock).toHaveBeenCalledWith('projects');
    expect(insertMock).toHaveBeenCalledWith([
      {
        user_id: userId,
        name: input.name,
        goal: input.goal,
        status: 'active',
        description: undefined,
      },
    ]);
    expect(result).toEqual(mockProject);
  });

  it('retrieves projects for a user', async () => {
    const fromMock = vi.mocked(supabase.from);
    const selectMock = vi.fn().mockReturnThis();
    const eqMock = vi.fn().mockReturnThis();
    const orderMock = vi.fn().mockResolvedValue({ data: [mockProject], error: null });

    fromMock.mockReturnValue({
      select: selectMock,
      eq: eqMock,
      order: orderMock,
    } as any);

    const result = await projectService.getProjects(userId);

    expect(fromMock).toHaveBeenCalledWith('projects');
    expect(selectMock).toHaveBeenCalledWith('*');
    expect(eqMock).toHaveBeenCalledWith('user_id', userId);
    expect(result).toEqual([mockProject]);
  });

  it('calculates project progress (commit count)', async () => {
    const fromMock = vi.mocked(supabase.from);
    const selectMock = vi.fn().mockReturnThis();
    const eqMock = vi.fn().mockResolvedValue({ count: 5, error: null });

    fromMock.mockReturnValue({
      select: selectMock,
      eq: eqMock,
    } as any);

    const result = await projectService.getProjectProgress('proj-123');

    expect(fromMock).toHaveBeenCalledWith('commits');
    expect(selectMock).toHaveBeenCalledWith('*', { count: 'exact', head: true });
    expect(eqMock).toHaveBeenCalledWith('project_id', 'proj-123');
    expect(result.commitCount).toBe(5);
  });
});
