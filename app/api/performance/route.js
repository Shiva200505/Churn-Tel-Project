import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

function readJsonl(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/).filter(Boolean);
  return lines.map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const range = (url.searchParams.get('range') || 'month').toLowerCase();
    const predictionsFile = path.join(process.cwd(), 'data', 'predictions.jsonl');
    const confirmationsFile = path.join(process.cwd(), 'data', 'confirmations.jsonl');
    const overridesFile = path.join(process.cwd(), 'data', 'overrides.jsonl');

    const predictions = readJsonl(predictionsFile);
    const confirmations = readJsonl(confirmationsFile);
    const overrides = readJsonl(overridesFile);

    const now = Date.now();
    const ranges = { week: 7*24*3600*1000, month: 30*24*3600*1000, quarter: 90*24*3600*1000 };
    const windowMs = ranges[range] || ranges.month;

    const inWindow = (ts) => now - new Date(ts).getTime() <= windowMs;
    const preds = predictions.filter(p => p.timestamp && inWindow(p.timestamp));
    const confMap = new Map();
    confirmations.filter(c => c.timestamp && inWindow(c.timestamp)).forEach(c => { confMap.set(c.input_key, c); });
    const overridesWindow = overrides.filter(o => o.timestamp && inWindow(o.timestamp));

    const count = preds.length;
    const success = preds.filter(p => confMap.has(p.input_key)).length;
    const accuracyProxy = count ? Number(((success / count) * 100).toFixed(1)) : 0;
    const overrideRate = count ? Number(((overridesWindow.length / count) * 100).toFixed(1)) : 0;

    let auc = 0;
    let precision = 0;
    let recall = 0;
    let f1 = 0;
    const resultsPath = path.join(process.cwd(), 'models', 'model_results.json');
    if (fs.existsSync(resultsPath)) {
      try {
        const results = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
        auc = Number(results.auc || results.accuracy || 0);
        const cm = results.confusion_matrix;
        if (Array.isArray(cm) && cm.length === 2 && Array.isArray(cm[0]) && Array.isArray(cm[1])) {
          const TN = Number(cm[0][0] || 0);
          const FP = Number(cm[0][1] || 0);
          const FN = Number(cm[1][0] || 0);
          const TP = Number(cm[1][1] || 0);
          precision = TP + FP > 0 ? Number(((TP / (TP + FP)) * 100).toFixed(1)) : 0;
          recall = TP + FN > 0 ? Number(((TP / (TP + FN)) * 100).toFixed(1)) : 0;
          const prec = TP + FP > 0 ? TP / (TP + FP) : 0;
          const rec = TP + FN > 0 ? TP / (TP + FN) : 0;
          f1 = prec + rec > 0 ? Number(((2 * prec * rec) / (prec + rec) * 100).toFixed(1)) : 0;
        }
      } catch {}
    }

    return NextResponse.json({ count, accuracyProxy, overrideRate, auc, precision, recall, f1, items: preds });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to compute performance', details: error.message }, { status: 500 });
  }
}
