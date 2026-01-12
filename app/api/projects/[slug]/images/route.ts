import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif'];

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const projectImagesPath = path.join(process.cwd(), 'public', 'projects', slug);

  try {
    const files = await fs.readdir(projectImagesPath);

    // Filtra apenas imagens (exclui .gitkeep, cover, etc)
    const images = files
      .filter((file) => {
        const ext = path.extname(file).toLowerCase();
        const name = path.basename(file, ext).toLowerCase();
        // Inclui apenas arquivos de imagem que não são cover
        return IMAGE_EXTENSIONS.includes(ext) && name !== 'cover';
      })
      .sort((a, b) => {
        // Ordena numericamente se possível (screenshot-1, screenshot-2, etc)
        const numA = parseInt(a.match(/\d+/)?.[0] || '0');
        const numB = parseInt(b.match(/\d+/)?.[0] || '0');
        return numA - numB;
      })
      .map((file) => `/projects/${slug}/${file}`);

    return NextResponse.json({ images, slug });
  } catch {
    return NextResponse.json({ images: [], slug });
  }
}
