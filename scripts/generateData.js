const fs = require('fs');
const path = require('path');

// Function to generate random data within a range
function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

// Function to generate random integer
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Function to randomly select from array
function randomChoice(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// Function to generate customer data
function generateCustomerData(count = 10000) {
  const customers = [];
  
  const contractTypes = ['Month-to-month', 'One year', 'Two year'];
  const paymentMethods = ['Electronic check', 'Mailed check', 'Bank transfer (automatic)', 'Credit card (automatic)'];
  const internetServices = ['DSL', 'Fiber optic', 'No'];
  const onlineServices = ['Yes', 'No'];
  const techSupport = ['Yes', 'No', 'No internet service'];
  const streamingServices = ['Yes', 'No', 'No internet service'];
  
  for (let i = 0; i < count; i++) {
    const customer = {
      customerID: `CUST${String(i + 1).padStart(6, '0')}`,
      gender: randomChoice(['Male', 'Female']),
      seniorCitizen: randomChoice([0, 1]),
      partner: randomChoice(['Yes', 'No']),
      dependents: randomChoice(['Yes', 'No']),
      tenure: randomInt(1, 72), // Months
      phoneService: randomChoice(['Yes', 'No']),
      multipleLines: randomChoice(['Yes', 'No', 'No phone service']),
      internetService: randomChoice(internetServices),
      onlineSecurity: randomChoice(onlineServices),
      onlineBackup: randomChoice(onlineServices),
      deviceProtection: randomChoice(onlineServices),
      techSupport: randomChoice(techSupport),
      streamingTV: randomChoice(streamingServices),
      streamingMovies: randomChoice(streamingServices),
      contract: randomChoice(contractTypes),
      paperlessBilling: randomChoice(['Yes', 'No']),
      paymentMethod: randomChoice(paymentMethods),
      monthlyCharges: parseFloat(randomBetween(18.25, 118.75).toFixed(2)),
      totalCharges: 0, // Will be calculated
      churn: 'No' // Will be determined by model
    };
    
    // Calculate total charges based on tenure and monthly charges
    customer.totalCharges = parseFloat((customer.monthlyCharges * customer.tenure * (0.8 + Math.random() * 0.4)).toFixed(2));
    
    // Generate churn based on features (simplified logic)
    let churnScore = 0;
    
    // Factors that increase churn probability
    if (customer.contract === 'Month-to-month') churnScore += 0.3;
    if (customer.paymentMethod === 'Electronic check') churnScore += 0.2;
    if (customer.tenure < 12) churnScore += 0.2;
    if (customer.monthlyCharges > 80) churnScore += 0.15;
    if (customer.onlineSecurity === 'No' && customer.internetService !== 'No') churnScore += 0.1;
    if (customer.techSupport === 'No' && customer.internetService !== 'No') churnScore += 0.1;
    
    // Factors that decrease churn probability
    if (customer.contract === 'Two year') churnScore -= 0.3;
    if (customer.tenure > 24) churnScore -= 0.2;
    if (customer.paymentMethod === 'Credit card (automatic)') churnScore -= 0.15;
    if (customer.onlineBackup === 'Yes') churnScore -= 0.1;
    if (customer.deviceProtection === 'Yes') churnScore -= 0.1;
    
    // Add some randomness
    churnScore += (Math.random() - 0.5) * 0.2;
    
    customer.churn = churnScore > 0.3 ? 'Yes' : 'No';
    
    customers.push(customer);
  }
  
  return customers;
}

// Function to save data to CSV
function saveToCSV(data, filename) {
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => `"${row[header]}"`).join(','))
  ].join('\n');
  
  fs.writeFileSync(filename, csvContent);
  console.log(`Data saved to ${filename}`);
}

// Function to save data to JSON
function saveToJSON(data, filename) {
  fs.writeFileSync(filename, JSON.stringify(data, null, 2));
  console.log(`Data saved to ${filename}`);
}

// Generate and save data
console.log('Generating telecom customer data...');
const customerData = generateCustomerData(15000); // Generate 15,000 customers

// Create data directory if it doesn't exist
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Save data in multiple formats
saveToCSV(customerData, path.join(dataDir, 'telecom_customers.csv'));
saveToJSON(customerData, path.join(dataDir, 'telecom_customers.json'));

// Generate sample data for testing
const sampleData = customerData.slice(0, 100);
saveToJSON(sampleData, path.join(dataDir, 'sample_customers.json'));

console.log(`Generated ${customerData.length} customer records`);
console.log('Data generation completed!');

// Print some statistics
const churnRate = (customerData.filter(c => c.churn === 'Yes').length / customerData.length * 100).toFixed(2);
console.log(`Churn rate: ${churnRate}%`);

const avgTenure = (customerData.reduce((sum, c) => sum + c.tenure, 0) / customerData.length).toFixed(1);
console.log(`Average tenure: ${avgTenure} months`);

const avgMonthlyCharges = (customerData.reduce((sum, c) => sum + c.monthlyCharges, 0) / customerData.length).toFixed(2);
console.log(`Average monthly charges: $${avgMonthlyCharges}`); 