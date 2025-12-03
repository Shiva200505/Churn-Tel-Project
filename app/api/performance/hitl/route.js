import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

function readJsonl(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/).filter(Boolean);
  return lines.map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}

export async function GET() {
  try {
    const predictionsFile = path.join(process.cwd(), 'data', 'predictions.jsonl');
    const overridesFile = path.join(process.cwd(), 'data', 'overrides.jsonl');

    const predictions = readJsonl(predictionsFile);
    const overrides = readJsonl(overridesFile);

    const predMap = new Map();
    predictions.forEach(p => { if (p.input_key) predMap.set(p.input_key, p); });

    let deltas = [];
    let flips = 0;
    overrides.forEach(o => {
      const p = predMap.get(o.input_key);
      if (!p) return;
      const before = Number(p.churn_probability || 0);
      const after = Number(o.probability || 0);
      if (!Number.isFinite(before) || !Number.isFinite(after)) return;
      deltas.push(after - before);
      const beforeLabelYes = before > 0.5;
      const afterLabelYes = after > 0.5;
      if (beforeLabelYes !== afterLabelYes) flips++;
    });

    const count = overrides.length;
    const meanDelta = count ? (deltas.reduce((s, d) => s + d, 0) / deltas.length) : 0;
    const flipRate = count ? Number(((flips / count) * 100).toFixed(1)) : 0;

    return NextResponse.json({ meanDelta, flipRate, count });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to compute HITL impact', details: error.message }, { status: 500 });
  }
}

