import { describe, it, expect, vi, beforeEach } from 'vitest';
import { aiService } from '../ai';
import { Commit, Project } from '@/types';

describe('aiService', () => {
  const mockProject: Project = {
    id: 'proj-1',
    user_id: 'user-1',
    name: 'Strength Gain',
    goal: 'Bench press 100kg',
    status: 'active',
    created_at: '2024-01-01',
  };

  const mockCommit: Commit = {
    id: 'commit-1',
    project_id: 'proj-1',
    user_id: 'user-1',
    date: '2024-01-01',
    created_at: '2024-01-01',
    exercises: [
      { id: 'ex-1', commit_id: 'commit-1', name: 'Bench Press', weight: 80, reps: 5, sets: 5, created_at: '2024-01-01' }
    ]
  };

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.OPENAI_API_KEY = 'test-key';
  });

  it('generates advice successfully', async () => {
    const mockResponse = {
      choices: [
        {
          message: {
            content: 'Keep up the good work! You are getting closer to your 100kg goal.'
          }
        }
      ]
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockResponse)
    });

    const advice = await aiService.generateAdvice(mockProject, mockCommit);

    expect(advice).toBe('Keep up the good work! You are getting closer to your 100kg goal.');
    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.openai.com/v1/chat/completions',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'Authorization': 'Bearer test-key'
        })
      })
    );
  });

  it('returns mock advice when API key is missing', async () => {
    const originalApiKey = process.env.OPENAI_API_KEY;
    delete process.env.OPENAI_API_KEY;
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    const advice = await aiService.generateAdvice(mockProject, mockCommit);

    expect(advice).toContain('Great work on your session');
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('OPENAI_API_KEY is not set'));
    
    process.env.OPENAI_API_KEY = originalApiKey;
  });

  it('handles OpenAI API errors', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      statusText: 'Unauthorized',
      json: vi.fn().mockResolvedValue({ error: { message: 'Invalid API key' } })
    });

    await expect(aiService.generateAdvice(mockProject, mockCommit)).rejects.toThrow('OpenAI API error: Invalid API key');
  });

  describe('generateFocusPoints', () => {
    it('generates focus points successfully', async () => {
      const mockResponse = {
        choices: [
          {
            message: {
              content: '1. Consistency is key\n2. Progressive overload\n3. Rest and recovery'
            }
          }
        ]
      };

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue(mockResponse)
      });

      const points = await aiService.generateFocusPoints('Build muscle', '3 days/week, gym access');

      expect(points).toEqual(['Consistency is key', 'Progressive overload', 'Rest and recovery']);
    });

    it('returns mock points when API key is missing', async () => {
      const originalApiKey = process.env.OPENAI_API_KEY;
      delete process.env.OPENAI_API_KEY;
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

      const points = await aiService.generateFocusPoints('Build muscle', '3 days/week');

      expect(points).toHaveLength(3);
      expect(points[0]).toBe('Maintain consistent training frequency');
      expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('OPENAI_API_KEY is not set'));
      
      process.env.OPENAI_API_KEY = originalApiKey;
    });
  });
});
