import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const id = data.id || crypto.randomUUID();
    const slug = data.name ? data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'default-project';
    
    let projectDir = path.join(process.cwd(), 'public', 'deployments', slug);
    try {
      if (!fs.existsSync(projectDir)) {
        fs.mkdirSync(projectDir, { recursive: true });
      }
      const reportPath = path.join(projectDir, 'report.json');
      fs.writeFileSync(reportPath, JSON.stringify({ id, ...data }, null, 2));
      if (data.landingPageCode) {
        fs.writeFileSync(path.join(projectDir, 'index.html'), data.landingPageCode);
      }
    } catch (writeError) {
      console.warn('Persisting report to public deployments failed, falling back to /tmp:', writeError);
      projectDir = path.join('/tmp', 'deployments', slug);
      if (!fs.existsSync(projectDir)) {
        fs.mkdirSync(projectDir, { recursive: true });
      }
      const reportPath = path.join(projectDir, 'report.json');
      fs.writeFileSync(reportPath, JSON.stringify({ id, ...data }, null, 2));
      if (data.landingPageCode) {
        fs.writeFileSync(path.join(projectDir, 'index.html'), data.landingPageCode);
      }
    }

    return NextResponse.json({ id, slug });
  } catch (error) {
    console.error('Failed to persist report data:', error);
    return NextResponse.json({ error: 'Failed to save report data' }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'Report ID required' }, { status: 400 });
    }

    const searchDirs = [
      path.join(process.cwd(), 'public', 'deployments'),
      path.join('/tmp', 'deployments')
    ];

    for (const deploymentsDir of searchDirs) {
      if (fs.existsSync(deploymentsDir)) {
        try {
          const projects = fs.readdirSync(deploymentsDir);
          for (const project of projects) {
            const projectPath = path.join(deploymentsDir, project);
            try {
              if (fs.statSync(projectPath).isDirectory()) {
                const reportFile = path.join(projectPath, 'report.json');
                if (fs.existsSync(reportFile)) {
                  const content = fs.readFileSync(reportFile, 'utf-8');
                  const reportData = JSON.parse(content);
                  if (reportData.id === id) {
                    return NextResponse.json({ data: reportData });
                  }
                }
              }
            } catch (innerErr) {
              console.error('JSON parsing or status check error for project:', projectPath, innerErr);
            }
          }
        } catch (dirErr) {
          console.error('Error listing directory:', deploymentsDir, dirErr);
        }
      }
    }
    
    return NextResponse.json({ error: 'Report not found or expired' }, { status: 404 });
  } catch (error) {
    console.error('Failed to fetch report data:', error);
    return NextResponse.json({ error: 'Failed to fetch report data' }, { status: 500 });
  }
}
