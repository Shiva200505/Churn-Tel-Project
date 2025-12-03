import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Check if backend is running
    const response = await fetch('http://localhost:3001/api/health', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const healthData = await response.json();
      return NextResponse.json({
        status: 'healthy',
        backend: healthData,
        frontend: 'Next.js running on port 3000'
      });
    } else {
      return NextResponse.json({
        status: 'unhealthy',
        error: 'Backend server not responding',
        frontend: 'Next.js running on port 3000'
      }, { status: 503 });
    }
  } catch (error) {
    return NextResponse.json({
      status: 'unhealthy',
      error: 'Cannot connect to backend server',
      details: error.message,
      frontend: 'Next.js running on port 3000'
    }, { status: 503 });
  }
}
