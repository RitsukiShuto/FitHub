import { NextRequest, NextResponse } from 'next/server';
import { aiService } from '@/lib/services/ai';
import { commitService } from '@/lib/services/commit';
import { projectService } from '@/lib/services/project';

export async function POST(req: NextRequest) {
  try {
    const { commitId, projectId } = await req.json();

    if (!commitId || !projectId) {
      return NextResponse.json({ error: 'Missing commitId or projectId' }, { status: 400 });
    }

    const [project, commit] = await Promise.all([
      projectService.getProjectById(projectId),
      commitService.getCommitById(commitId)
    ]);

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    if (!commit) {
      return NextResponse.json({ error: 'Commit not found' }, { status: 404 });
    }

    const advice = await aiService.generateAdvice(project, commit);
    await commitService.updateCommitAdvice(commitId, advice);

    return NextResponse.json({ advice });
  } catch (error: any) {
    console.error('API Error in /api/advice:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
