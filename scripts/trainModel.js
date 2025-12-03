const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

function runPythonScript(scriptPath) {
  return new Promise((resolve, reject) => {
    console.log(`Running Python script: ${scriptPath}`);
    
    const pythonProcess = spawn('python', [scriptPath], {
      stdio: 'inherit'
    });
    
    pythonProcess.on('close', (code) => {
      if (code === 0) {
        console.log('Python script completed successfully');
        resolve();
      } else {
        console.error(`Python script failed with code ${code}`);
        reject(new Error(`Python script failed with code ${code}`));
      }
    });
    
    pythonProcess.on('error', (error) => {
      console.error('Failed to start Python script:', error);
      reject(error);
    });
  });
}

async function main() {
  try {
    console.log('Starting model training process...');
    
    // Check if data exists
    const dataPath = path.join(__dirname, '..', 'data', 'telecom_customers.json');
    if (!fs.existsSync(dataPath)) {
      console.log('Data not found. Generating data first...');
      const generateDataScript = path.join(__dirname, 'generateData.js');
      const { spawn } = require('child_process');
      
      const dataProcess = spawn('node', [generateDataScript], {
        stdio: 'inherit'
      });
      
      await new Promise((resolve, reject) => {
        dataProcess.on('close', (code) => {
          if (code === 0) {
            console.log('Data generation completed');
            resolve();
          } else {
            reject(new Error(`Data generation failed with code ${code}`));
          }
        });
      });
    }
    
    // Run the Python training script
    const trainScriptPath = path.join(__dirname, 'trainModel.py');
    await runPythonScript(trainScriptPath);
    
    console.log('Model training completed successfully!');
    
    // Check if model files were created
    const modelDir = path.join(__dirname, '..', 'models');
    const modelFiles = [
      'churn_model.pkl',
      'label_encoders.pkl',
      'scaler.pkl',
      'feature_names.json',
      'model_results.json'
    ];
    
    console.log('\nChecking model files:');
    modelFiles.forEach(file => {
      const filePath = path.join(modelDir, file);
      if (fs.existsSync(filePath)) {
        console.log(`✓ ${file} - Created successfully`);
      } else {
        console.log(`✗ ${file} - Missing`);
      }
    });
    
  } catch (error) {
    console.error('Error during model training:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { main }; 