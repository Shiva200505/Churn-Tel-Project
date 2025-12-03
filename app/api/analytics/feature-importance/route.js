import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const resultsPath = path.join(process.cwd(), 'models', 'model_results.json');
    if (!fs.existsSync(resultsPath)) {
      return NextResponse.json({ feature_importance: [], accuracy: null });
    }
    const results = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
    return NextResponse.json({ feature_importance: results.feature_importance, accuracy: results.accuracy });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to load feature importance', details: error.message },
      { status: 500 }
    );
  }
}
