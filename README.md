# Telecom Churn Predictor

An interactive web application for predicting customer churn in telecom services using machine learning.

## Features

- 🤖 **Machine Learning Model**: Trained on telecom customer data
- 📊 **Interactive Dashboard**: Real-time analytics and insights
- 🎯 **Churn Prediction**: Predict customer churn probability
- 📈 **Risk Analysis**: Identify key risk factors
- 💡 **Recommendations**: Get actionable insights

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- Required Python packages: `scikit-learn`, `pandas`, `numpy`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd telecom-churn-predictor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application

**Option 1: Use the setup script (Recommended)**
```bash
npm run setup
```

This will:
- Generate sample customer data
- Train the machine learning model
- Start both frontend (port 3000) and backend (port 3001) servers

**Option 2: Manual setup**
```bash
# Generate data
npm run generate-data

# Train model
npm run train-model

# Start backend server (in one terminal)
node server.js

# Start frontend (in another terminal)
npm run dev
```

## Application Structure

```
├── app/                    # Next.js frontend
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.js          # Root layout
│   └── page.js            # Main page
├── components/            # React components
├── models/               # Trained ML models
├── scripts/              # Data generation and training
├── server.js             # Express backend
└── start.js              # Setup script
```

## API Endpoints

### Frontend (Next.js - Port 3000)
- `GET /api/health` - Health check
- `POST /api/predict` - Churn prediction (proxies to backend)

### Backend (Express - Port 3001)
- `GET /api/health` - Backend health check
- `POST /api/predict` - Churn prediction
- `GET /api/stats` - Customer statistics
- `GET /api/sample-customers` - Sample customer data

## Troubleshooting

### "Failed to get prediction" Error

1. **Check if backend is running**
   ```bash
   curl http://localhost:3001/api/health
   ```

2. **Start the backend server**
   ```bash
   node server.js
   ```

3. **Verify model exists**
   ```bash
   ls models/churn_model.pkl
   ```

4. **Retrain model if needed**
   ```bash
   npm run train-model
   ```

### Hydration Warnings

These warnings are cosmetic and don't affect functionality. They're caused by browser-specific attributes added to form elements.

### Port Conflicts

If ports 3000 or 3001 are in use:
- Frontend: Change in `package.json` dev script
- Backend: Change `PORT` in `server.js`

## Usage

1. **Open the application**: http://localhost:3000
2. **Fill in customer information** in the form
3. **Click "Predict Churn"** to get results
4. **View detailed analytics** in the dashboard

## Model Information

- **Algorithm**: Random Forest Classifier
- **Features**: 19 customer attributes
- **Accuracy**: ~87% on test data
- **Training Data**: 7,043 customer records

## Development

### Adding New Features

1. **Frontend**: Edit components in `/components`
2. **Backend**: Modify `server.js` and Python scripts
3. **Model**: Update training scripts in `/scripts`

### Data Structure

Customer data includes:
- Personal info (gender, age, partner, dependents)
- Service details (tenure, phone, internet services)
- Billing info (contract, payment method, charges)

## License

MIT License - see LICENSE file for details. 


i want you to uptate the readme file in depth in accurate acccordign to cheanged structure, mentioning each files project directlries why exist, what pusprose, how its there, inside every file what is going on means expalin each important conept of code of each file each code and important code logic, also wants to explain the full project overflow like from frontedn its features how to run itm how it hand in with backend, how backend working with what constraint in which file it is, what actallly a backend is , what are api, which api used, why used them only, where its used, what it does ,  advantage of that, each and every single api, for each of the language what is that language is, some overview of that language, then where and why used it, which concepts of it used, in which file, logic of every important aspect in this project of eveery language and every single minute to big concept
though its ok if readme file becomes too large or 1000 or 2000 lines, use your full potential
explain all the above and all important points that in your mind from basic to advance as if i dont know atleast html also i am a 5 years old fresher

