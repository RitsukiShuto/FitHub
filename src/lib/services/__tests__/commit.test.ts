import { describe, it, expect, vi, beforeEach } from 'vitest';
import { commitService } from '../commit';
import { supabase } from '../../supabase';

// Mock Supabase client
vi.mock('../../supabase', () => ({
  supabase: {
    from: vi.fn(),
  },
}));

describe('commitService', () => {
  const userId = 'user-123';
  const projectId = 'proj-123';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('records a commit with exercises successfully', async () => {
    const fromMock = vi.mocked(supabase.from);

    const mockCommit = { id: 'commit-123', project_id: projectId, user_id: userId, date: '2024-01-01' };
    const mockExercises = [
      { id: 'ex-1', name: 'Bench Press', weight: 80, reps: 10, sets: 3, commit_id: 'commit-123' }
    ];

    // Mock for 'commits' table
    const commitInsertMock = vi.fn().mockReturnThis();
    const commitSelectMock = vi.fn().mockReturnThis();
    const commitSingleMock = vi.fn().mockResolvedValue({ data: mockCommit, error: null });

    // Mock for 'exercises' table
    const exInsertMock = vi.fn().mockReturnThis();
    const exSelectMock = vi.fn().mockResolvedValue({ data: mockExercises, error: null });

    fromMock.mockImplementation((table: string) => {
      if (table === 'commits') {
        return {
          insert: commitInsertMock,
          select: commitSelectMock,
          single: commitSingleMock,
        } as any;
      }
      if (table === 'exercises') {
        return {
          insert: exInsertMock,
          select: exSelectMock,
        } as any;
      }
      return {} as any;
    });

    const input = {
      project_id: projectId,
      date: '2024-01-01',
      exercises: [
        { name: 'Bench Press', weight: 80, reps: 10, sets: 3 }
      ],
    };

    const result = await commitService.recordCommit(userId, input);

    expect(fromMock).toHaveBeenCalledWith('commits');
    expect(commitInsertMock).toHaveBeenCalledWith([
      {
        user_id: userId,
        project_id: projectId,
        date: '2024-01-01',
        notes: undefined,
      },
    ]);
    expect(fromMock).toHaveBeenCalledWith('exercises');
    expect(exInsertMock).toHaveBeenCalledWith([
      {
        commit_id: 'commit-123',
        name: 'Bench Press',
        weight: 80,
        reps: 10,
        sets: 3,
      },
    ]);
    expect(result.exercises).toEqual(mockExercises);
  });

  it('rejects negative weights', async () => {
    const input = {
      project_id: projectId,
      date: '2024-01-01',
      exercises: [
        { name: 'Bench Press', weight: -10, reps: 10, sets: 3 }
      ],
    };

    await expect(commitService.recordCommit(userId, input)).rejects.toThrow('Weight cannot be negative');
  });

  it('rejects negative reps', async () => {
    const input = {
      project_id: projectId,
      date: '2024-01-01',
      exercises: [
        { name: 'Bench Press', weight: 80, reps: -5, sets: 3 }
      ],
    };

    await expect(commitService.recordCommit(userId, input)).rejects.toThrow('Reps cannot be negative');
  });

  it('rejects empty exercise list', async () => {
    const input = {
      project_id: projectId,
      date: '2024-01-01',
      exercises: [],
    };

    await expect(commitService.recordCommit(userId, input)).rejects.toThrow('Workout record cannot be empty');
  });

  it('gets a commit by id', async () => {
    const fromMock = vi.mocked(supabase.from);
    const mockCommit = { id: 'commit-123', project_id: projectId, user_id: userId, date: '2024-01-01' };

    const selectMock = vi.fn().mockReturnThis();
    const eqMock = vi.fn().mockReturnThis();
    const singleMock = vi.fn().mockResolvedValue({ data: mockCommit, error: null });

    fromMock.mockImplementation(() => ({
      select: selectMock,
      eq: eqMock,
      single: singleMock,
    } as any));

    const result = await commitService.getCommitById('commit-123');

    expect(fromMock).toHaveBeenCalledWith('commits');
    expect(eqMock).toHaveBeenCalledWith('id', 'commit-123');
    expect(result).toEqual(mockCommit);
  });

  it('updates commit advice', async () => {
    const fromMock = vi.mocked(supabase.from);
    const updateMock = vi.fn().mockReturnThis();
    const eqMock = vi.fn().mockResolvedValue({ error: null });

    fromMock.mockImplementation(() => ({
      update: updateMock,
      eq: eqMock,
    } as any));

    await commitService.updateCommitAdvice('commit-123', 'Great job!');

    expect(fromMock).toHaveBeenCalledWith('commits');
    expect(updateMock).toHaveBeenCalledWith({ ai_feedback: 'Great job!' });
    expect(eqMock).toHaveBeenCalledWith('id', 'commit-123');
  });

  it('gets latest performance for an exercise', async () => {
    const fromMock = vi.mocked(supabase.from);
    const mockExercise = { id: 'ex-1', name: 'Bench Press', weight: 80, reps: 10, sets: 3 };

    const selectMock = vi.fn().mockReturnThis();
    const eqMock1 = vi.fn().mockReturnThis();
    const eqMock2 = vi.fn().mockReturnThis();
    const orderMock = vi.fn().mockReturnThis();
    const limitMock = vi.fn().mockResolvedValue({ data: [mockExercise], error: null });

    fromMock.mockImplementation(() => ({
      select: selectMock,
      eq: eqMock1.mockImplementation(() => ({
        eq: eqMock2.mockImplementation(() => ({
          order: orderMock.mockImplementation(() => ({
            limit: limitMock,
          })),
        })),
      })),
    } as any));

    const result = await commitService.getLatestPerformance(userId, 'Bench Press');

    expect(fromMock).toHaveBeenCalledWith('exercises');
    expect(selectMock).toHaveBeenCalledWith(expect.stringContaining('commits!inner'));
    expect(eqMock1).toHaveBeenCalledWith('commits.user_id', userId);
    expect(eqMock2).toHaveBeenCalledWith('name', 'Bench Press');
    expect(orderMock).toHaveBeenCalledWith('date', { foreignTable: 'commits', ascending: false });
    expect(result).toEqual(mockExercise);
  });
});
