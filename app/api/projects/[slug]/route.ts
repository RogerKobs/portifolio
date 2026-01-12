import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get('locale') || 'pt';

  const fileName = locale === 'en' ? 'us.md' : 'pt.md';

  const projectPath = path.join(
    process.cwd(),
    'content',
    'projects',
    slug,
    fileName,
  );

  try {
    const content = await fs.readFile(projectPath, 'utf-8');
    return NextResponse.json({ content, slug, locale });
  } catch {
    // Tenta fallback para pt.md se o arquivo do locale não existir
    if (locale === 'en') {
      try {
        const fallbackPath = path.join(
          process.cwd(),
          'content',
          'projects',
          slug,
          'pt.md',
        );
        const content = await fs.readFile(fallbackPath, 'utf-8');
        return NextResponse.json({ content, slug, locale: 'pt' });
      } catch {
        return NextResponse.json(
          { error: 'Project not found' },
          { status: 404 },
        );
      }
    }
    return NextResponse.json({ error: 'Project not found' }, { status: 404 });
  }
}
