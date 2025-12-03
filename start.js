const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting Telecom Churn Predictor...\n');

async function checkDependencies() {
  console.log('📋 Checking dependencies...');
  
  // Check if data exists
  const dataPath = path.join(__dirname, 'data', 'telecom_customers.json');
  if (!fs.existsSync(dataPath)) {
    console.log('📊 Generating customer data...');
    await runScript('scripts/generateData.js');
  } else {
    console.log('✅ Customer data already exists');
  }
  
  // Check if model exists
  const modelPath = path.join(__dirname, 'models', 'churn_model.pkl');
  if (!fs.existsSync(modelPath)) {
    console.log('🤖 Training machine learning model...');
    await runScript('scripts/trainModel.js');
  } else {
    console.log('✅ ML model already trained');
  }
}

function runScript(scriptPath) {
  return new Promise((resolve, reject) => {
    const process = spawn('node', [scriptPath], {
      stdio: 'inherit'
    });
    
    process.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`Script failed with code ${code}`));
      }
    });
    
    process.on('error', (error) => {
      reject(error);
    });
  });
}

function startServer() {
  console.log('\n🌐 Starting backend server...');
  const server = spawn('node', ['server.js'], {
    stdio: 'inherit'
  });
  
  server.on('error', (error) => {
    console.error('❌ Server error:', error);
  });
  
  return server;
}

function startFrontend() {
  console.log('🎨 Starting frontend development server...');
  const frontend = spawn('npm', ['run', 'dev'], {
    stdio: 'inherit'
  });
  
  frontend.on('error', (error) => {
    console.error('❌ Frontend error:', error);
  });
  
  return frontend;
}

async function main() {
  try {
    await checkDependencies();
    
    console.log('\n🎯 Starting application servers...');
    console.log('📱 Frontend will be available at: http://localhost:3000');
    console.log('🔧 Backend API will be available at: http://localhost:3001');
    console.log('\n⏳ Please wait for both servers to start...\n');
    
    const server = startServer();
    const frontend = startFrontend();
    
    // Handle process termination
    process.on('SIGINT', () => {
      console.log('\n🛑 Shutting down servers...');
      server.kill();
      frontend.kill();
      process.exit(0);
    });
    
    process.on('SIGTERM', () => {
      console.log('\n🛑 Shutting down servers...');
      server.kill();
      frontend.kill();
      process.exit(0);
    });
    
  } catch (error) {
    console.error('❌ Error starting application:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
} 