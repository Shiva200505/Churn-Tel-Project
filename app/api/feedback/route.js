import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

function sortKeys(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(sortKeys);
  const keys = Object.keys(obj).sort();
  const sorted = {};
  for (const k of keys) {
    const v = obj[k];
    let nv = v;
    if (typeof v === 'string') nv = v.trim();
    sorted[k] = sortKeys(nv);
  }
  return sorted;
}
function canonicalize(input) {
  return JSON.stringify(sortKeys(input));
}
function inputKey(input) {
  const s = canonicalize(input);
  return crypto.createHash('sha256').update(s).digest('hex');
}

export async function POST(request) {
  try {
    const { customerData, correctedProbability } = await request.json();
    const key = inputKey(customerData || {});
    const rec = {
      input_key: key,
      probability: Number(correctedProbability),
      input_snapshot: customerData,
      source: 'user_feedback',
      timestamp: new Date().toISOString()
    };
    const filePath = path.join(process.cwd(), 'data', 'overrides.jsonl');
    const line = JSON.stringify(rec) + '\n';
    try {
      fs.appendFileSync(filePath, line, 'utf8');
    } catch {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.appendFileSync(filePath, line, 'utf8');
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save feedback', details: error.message }, { status: 500 });
  }
}

