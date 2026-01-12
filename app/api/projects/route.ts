import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get('locale') || 'pt';

  const projectsDir = path.join(process.cwd(), 'content', 'projects');

  try {
    const entries = await fs.readdir(projectsDir, { withFileTypes: true });
    const slugs = entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);

    return NextResponse.json({ slugs, locale });
  } catch {
    return NextResponse.json({ slugs: [], locale });
  }
}
