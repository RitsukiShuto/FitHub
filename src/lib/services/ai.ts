import { Commit, Project } from '@/types';

export const aiService = {
  async generateAdvice(project: Project, commit: Commit): Promise<string> {
    const apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      console.warn('OPENAI_API_KEY is not set. Returning mock advice.');
      return `Great work on your session for "${project.name}"! To reach your goal of "${project.goal}", try to maintain this consistency and focus on progressive overload in your next workout.`;
    }

    const exercisesSummary = commit.exercises?.map(ex => 
      `${ex.name}: ${ex.sets} sets of ${ex.reps} reps${ex.weight ? ` @ ${ex.weight}kg` : ''}`
    ).join(', ');

    const prompt = `
      Project Goal: ${project.goal}
      Workout Session: ${exercisesSummary || 'No exercises logged'}
      Notes: ${commit.notes || 'No notes'}
      
      Provide actionable training advice based on this session and the overall goal. Keep it concise (2-3 sentences).
    `;

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: 'You are a professional fitness coach.' },
            { role: 'user', content: prompt }
          ],
          max_tokens: 150,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`OpenAI API error: ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0].message.content.trim();
    } catch (error) {
      console.error('Error calling OpenAI:', error);
      throw error;
    }
  },

  async generateFocusPoints(goal: string, resources: string): Promise<string[]> {
    const apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      console.warn('OPENAI_API_KEY is not set. Returning mock focus points.');
      return [
        "Maintain consistent training frequency",
        "Focus on progressive overload",
        "Prioritize recovery and sleep"
      ];
    }

    const prompt = `
      Project Goal: ${goal}
      Available Resources: ${resources}
      
      Based on the goal and resources, provide 3 actionable strategic focus points for this fitness project.
      Keep each focus point short (under 10 words).
      Return them as a simple bulleted list.
    `;

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: 'You are a professional fitness coach.' },
            { role: 'user', content: prompt }
          ],
          max_tokens: 150,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`OpenAI API error: ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices[0].message.content.trim();
      return content.split('\n')
        .map((line: string) => line.replace(/^\d+\.\s*|-\s*/, '').trim())
        .filter((line: string) => line.length > 0)
        .slice(0, 3);
    } catch (error) {
      console.error('Error calling OpenAI:', error);
      throw error;
    }
  }
};
