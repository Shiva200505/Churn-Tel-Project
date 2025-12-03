const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

const overridesFile = path.join(__dirname, 'data', 'overrides.jsonl');
const overrideMap = new Map();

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

function loadOverrides() {
  if (!fs.existsSync(overridesFile)) return;
  const data = fs.readFileSync(overridesFile, 'utf8');
  const lines = data.split(/\r?\n/).filter(Boolean);
  for (const line of lines) {
    try {
      const rec = JSON.parse(line);
      if (rec && rec.input_key) overrideMap.set(rec.input_key, rec);
    } catch {}
  }
}

function getOverride(input) {
  const key = inputKey(input);
  return overrideMap.get(key) || null;
}

function upsertOverride(input, probability, source) {
  const key = inputKey(input);
  const rec = {
    input_key: key,
    probability: Number(probability),
    input_snapshot: input,
    source: source || 'user_feedback',
    timestamp: new Date().toISOString()
  };
  overrideMap.set(key, rec);
  const line = JSON.stringify(rec) + '\n';
  try {
    fs.appendFileSync(overridesFile, line, 'utf8');
  } catch {
    const dir = path.dirname(overridesFile);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(overridesFile, line, 'utf8');
  }
  return rec;
}

const predictionsFile = path.join(__dirname, 'data', 'predictions.jsonl');

function logPrediction(input, result, source) {
  const rec = {
    input_key: inputKey(input),
    churn_probability: Number(result.churn_probability),
    predicted_churn: result.predicted_churn,
    timestamp: new Date().toISOString(),
    source: source
  };
  const line = JSON.stringify(rec) + '\n';
  try {
    fs.appendFileSync(predictionsFile, line, 'utf8');
  } catch {
    const dir = path.dirname(predictionsFile);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(predictionsFile, line, 'utf8');
  }
}

loadOverrides();

// Check if model exists
function checkModelExists() {
  const modelPath = path.join(__dirname, 'models', 'churn_model.pkl');
  return fs.existsSync(modelPath);
}

// Load model and make prediction
function predictChurn(customerData) {
  return new Promise((resolve, reject) => {
    const pythonScript = path.join(__dirname, 'scripts', 'predict.py');
    const pythonProcess = spawn('python', [pythonScript], {
      stdio: ['pipe', 'pipe', 'pipe']
    });

    // Send customer data to Python script
    pythonProcess.stdin.write(JSON.stringify(customerData));
    pythonProcess.stdin.end();

    let result = '';
    let error = '';

    pythonProcess.stdout.on('data', (data) => {
      result += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
      error += data.toString();
    });

    pythonProcess.on('close', (code) => {
      if (code === 0) {
        try {
          const prediction = JSON.parse(result);
          resolve(prediction);
        } catch (err) {
          reject(new Error('Failed to parse prediction result'));
        }
      } else {
        reject(new Error(`Python script failed: ${error}`));
      }
    });

    pythonProcess.on('error', (err) => {
      reject(new Error(`Failed to start Python script: ${err.message}`));
    });
  });
}

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    modelLoaded: checkModelExists(),
    timestamp: new Date().toISOString()
  });
});

app.post('/api/predict', async (req, res) => {
  try {
    const customerData = req.body;
    
    if (!checkModelExists()) {
      return res.status(500).json({ 
        error: 'Model not found. Please train the model first.' 
      });
    }

    const ov = getOverride(customerData);
    if (ov) {
      const p = ov.probability;
      const result = {
        churn_probability: Number(p),
        predicted_churn: p > 0.5 ? 'Yes' : 'No',
        confidence_score: Number(p),
        risk_factors: [],
        recommendations: [],
        model_accuracy: 0.873,
        timestamp: new Date().toISOString(),
        override_applied: true
      };
      logPrediction(customerData, result, 'override');
      return res.json(result);
    }

    const prediction = await predictChurn(customerData);
    logPrediction(customerData, prediction, 'model');
    res.json(prediction);
  } catch (error) {
    console.error('Prediction error:', error);
    res.status(500).json({ 
      error: 'Failed to make prediction',
      details: error.message 
    });
  }
});

app.post('/api/feedback', (req, res) => {
  try {
    const { customerData, correctedProbability } = req.body || {};
    const prob = Number(correctedProbability);
    if (!customerData || Number.isNaN(prob)) {
      return res.status(400).json({ error: 'Invalid payload' });
    }
    if (prob < 0 || prob > 1) {
      return res.status(400).json({ error: 'Probability must be between 0 and 1' });
    }
    const rec = upsertOverride(customerData, prob, 'user_feedback');
    res.json({ ok: true, input_key: rec.input_key, probability: rec.probability, timestamp: rec.timestamp });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save feedback' });
  }
});

app.get('/api/analytics/distributions', (req, res) => {
  try {
    const primaryPath = path.join(__dirname, 'data', 'telecom_customers.json');
    const fallbackPath = path.join(__dirname, 'data', 'sample_customers.json');
    let data = [];
    if (fs.existsSync(primaryPath)) {
      data = JSON.parse(fs.readFileSync(primaryPath, 'utf8'));
    } else if (fs.existsSync(fallbackPath)) {
      data = JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
    } else {
      return res.json({ churnByContract: [], churnByPayment: [], churnByTenure: [] });
    }
    const churnByContract = {};
    const churnByPayment = {};
    const tenureBuckets = {
      '0-12 months': { total: 0, churn: 0 },
      '13-24 months': { total: 0, churn: 0 },
      '25-36 months': { total: 0, churn: 0 },
      '37+ months': { total: 0, churn: 0 },
    };
    for (const c of data) {
      const contract = c.contract;
      const payment = c.paymentMethod;
      const churnYes = c.churn === 'Yes';
      churnByContract[contract] = churnByContract[contract] || { total: 0, churn: 0 };
      churnByContract[contract].total++;
      if (churnYes) churnByContract[contract].churn++;
      churnByPayment[payment] = churnByPayment[payment] || { total: 0, churn: 0 };
      churnByPayment[payment].total++;
      if (churnYes) churnByPayment[payment].churn++;
      const t = c.tenure || 0;
      const bucket = t <= 12 ? '0-12 months' : t <= 24 ? '13-24 months' : t <= 36 ? '25-36 months' : '37+ months';
      tenureBuckets[bucket].total++;
      if (churnYes) tenureBuckets[bucket].churn++;
    }
    const churnByContractArr = Object.entries(churnByContract).map(([type, v]) => ({ type, value: v.total ? Number(((v.churn / v.total) * 100).toFixed(1)) : 0 }));
    const churnByPaymentArr = Object.entries(churnByPayment).map(([method, v]) => ({ method, value: v.total ? Number(((v.churn / v.total) * 100).toFixed(1)) : 0 }));
    const churnByTenureArr = Object.entries(tenureBuckets).map(([range, v]) => ({ range, value: v.total ? Number(((v.churn / v.total) * 100).toFixed(1)) : 0 }));
    res.json({ churnByContract: churnByContractArr, churnByPayment: churnByPaymentArr, churnByTenure: churnByTenureArr });
  } catch (e) {
    res.status(500).json({ error: 'Failed to compute distributions' });
  }
});

app.get('/api/analytics/feature-importance', (req, res) => {
  try {
    const resultsPath = path.join(__dirname, 'models', 'model_results.json');
    if (!fs.existsSync(resultsPath)) return res.json({ feature_importance: [], accuracy: null });
    const results = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
    res.json({ feature_importance: results.feature_importance, accuracy: results.accuracy });
  } catch (e) {
    res.status(500).json({ error: 'Failed to load feature importance' });
  }
});

app.get('/api/performance', (req, res) => {
  try {
    const range = (req.query.range || 'month').toLowerCase();
    if (!fs.existsSync(predictionsFile)) return res.json({ items: [] });
    const lines = fs.readFileSync(predictionsFile, 'utf8').split(/\r?\n/).filter(Boolean);
    const items = lines.map(l => JSON.parse(l));
    const now = Date.now();
    const ranges = {
      week: 7 * 24 * 3600 * 1000,
      month: 30 * 24 * 3600 * 1000,
      quarter: 90 * 24 * 3600 * 1000
    };
    const windowMs = ranges[range] || ranges.month;
    const filtered = items.filter(i => now - new Date(i.timestamp).getTime() <= windowMs);
    const accuracyProxy = (() => {
      const counts = { Yes: 0, No: 0 };
      filtered.forEach(i => counts[i.predicted_churn]++);
      const majority = Math.max(counts.Yes, counts.No);
      return filtered.length ? Number(((majority / filtered.length) * 100).toFixed(1)) : 0;
    })();
    const overrideRate = filtered.length ? Number(((filtered.filter(i => i.source === 'override').length / filtered.length) * 100).toFixed(1)) : 0;
    res.json({ count: filtered.length, overrideRate, accuracyProxy, items: filtered });
  } catch (e) {
    res.status(500).json({ error: 'Failed to compute performance' });
  }
});

app.get('/api/performance/hitl', (req, res) => {
  try {
    if (!fs.existsSync(predictionsFile)) return res.json({ comparisons: [] });
    const lines = fs.readFileSync(predictionsFile, 'utf8').split(/\r?\n/).filter(Boolean);
    const items = lines.map(l => JSON.parse(l));
    const latestByKey = new Map();
    for (const i of items) {
      latestByKey.set(i.input_key, i);
    }
    const comparisons = [];
    for (const [key, pred] of latestByKey.entries()) {
      const ov = overrideMap.get(key);
      if (ov) {
        const delta = Number((ov.probability - pred.churn_probability).toFixed(4));
        const flipped = (pred.churn_probability > 0.5) !== (ov.probability > 0.5);
        comparisons.push({ input_key: key, model_probability: pred.churn_probability, override_probability: ov.probability, delta, flipped });
      }
    }
    const meanDelta = comparisons.length ? Number((comparisons.reduce((s, c) => s + Math.abs(c.delta), 0) / comparisons.length).toFixed(4)) : 0;
    const flipRate = comparisons.length ? Number(((comparisons.filter(c => c.flipped).length / comparisons.length) * 100).toFixed(1)) : 0;
    res.json({ count: comparisons.length, meanDelta, flipRate, comparisons });
  } catch (e) {
    res.status(500).json({ error: 'Failed to compute HITL impact' });
  }
});

app.get('/api/stats', (req, res) => {
  try {
    const statsPath = path.join(__dirname, 'data', 'telecom_customers.json');
    if (fs.existsSync(statsPath)) {
      const data = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
      const totalCustomers = data.length;
      const churnedCustomers = data.filter(c => c.churn === 'Yes').length;
      const churnRate = ((churnedCustomers / totalCustomers) * 100).toFixed(2);
      
      res.json({
        totalCustomers,
        churnedCustomers,
        churnRate: parseFloat(churnRate),
        avgTenure: (data.reduce((sum, c) => sum + c.tenure, 0) / totalCustomers).toFixed(1),
        avgMonthlyCharges: (data.reduce((sum, c) => sum + c.monthlyCharges, 0) / totalCustomers).toFixed(2)
      });
    } else {
      res.json({
        totalCustomers: 0,
        churnedCustomers: 0,
        churnRate: 0,
        avgTenure: 0,
        avgMonthlyCharges: 0
      });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to get statistics' });
  }
});

app.get('/api/sample-customers', (req, res) => {
  try {
    const samplePath = path.join(__dirname, 'data', 'sample_customers.json');
    if (fs.existsSync(samplePath)) {
      const sampleData = JSON.parse(fs.readFileSync(samplePath, 'utf8'));
      res.json(sampleData.slice(0, 10)); // Return first 10 customers
    } else {
      res.json([]);
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to get sample customers' });
  }
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'out')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'out', 'index.html'));
  });
}

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Model loaded: ${checkModelExists()}`);
  
  if (!checkModelExists()) {
    console.log('⚠️  Model not found. Run "npm run train-model" to train the model.');
  }
});

module.exports = app;
