import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    
    // 1. Check local public deployments folder first
    let dirPath = path.join(process.cwd(), 'public', 'deployments', slug);
    let filePath = path.join(dirPath, 'index.html');
    
    if (!fs.existsSync(filePath)) {
      // 2. Check /tmp deployments folder
      dirPath = path.join('/tmp', 'deployments', slug);
      filePath = path.join(dirPath, 'index.html');
    }
    
    // Check if the slug itself points to a file directly (e.g. slug is direct file path)
    if (!fs.existsSync(filePath)) {
      const publicRawPath = path.join(process.cwd(), 'public', 'deployments', slug);
      if (fs.existsSync(publicRawPath) && !fs.statSync(publicRawPath).isDirectory()) {
        filePath = publicRawPath;
      } else {
        const tmpRawPath = path.join('/tmp', 'deployments', slug);
        if (fs.existsSync(tmpRawPath) && !fs.statSync(tmpRawPath).isDirectory()) {
          filePath = tmpRawPath;
        }
      }
    }
    
    if (fs.existsSync(filePath) && !fs.statSync(filePath).isDirectory()) {
      const content = fs.readFileSync(filePath, 'utf-8');
      return new NextResponse(content, {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store, max-age=0',
        },
      });
    }
    
    return new NextResponse('File not found', { status: 404 });
  } catch (error) {
    console.error('Error serving deployment:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
