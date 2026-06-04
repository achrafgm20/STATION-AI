import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const id = data.id || crypto.randomUUID();
    const slug = data.name ? data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'default-project';
    
    // Define the directory for the project under public/deployments
    const projectDir = path.join(process.cwd(), 'public', 'deployments', slug);
    if (!fs.existsSync(projectDir)) {
      fs.mkdirSync(projectDir, { recursive: true });
    }

    // Write the report details (the JSON) to report.json in that folder
    const reportPath = path.join(projectDir, 'report.json');
    fs.writeFileSync(reportPath, JSON.stringify({ id, ...data }, null, 2));

    // Also write index.html / landing page if present to keep code base in one folder
    if (data.landingPageCode) {
      fs.writeFileSync(path.join(projectDir, 'index.html'), data.landingPageCode);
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

    // Locate the report.json inside the deployments folder hierarchy
    const deploymentsDir = path.join(process.cwd(), 'public', 'deployments');
    if (!fs.existsSync(deploymentsDir)) {
      return NextResponse.json({ error: 'No deployments found' }, { status: 404 });
    }

    const projects = fs.readdirSync(deploymentsDir);
    for (const project of projects) {
      const projectPath = path.join(deploymentsDir, project);
      if (fs.statSync(projectPath).isDirectory()) {
        const reportFile = path.join(projectPath, 'report.json');
        if (fs.existsSync(reportFile)) {
          const content = fs.readFileSync(reportFile, 'utf-8');
          try {
            const reportData = JSON.parse(content);
            if (reportData.id === id) {
              return NextResponse.json({ data: reportData });
            }
          } catch (e) {
            console.error('JSON parsing error for report:', reportFile, e);
          }
        }
      }
    }
    
    return NextResponse.json({ error: 'Report not found or expired' }, { status: 404 });
  } catch (error) {
    console.error('Failed to fetch report data:', error);
    return NextResponse.json({ error: 'Failed to fetch report data' }, { status: 500 });
  }
}
