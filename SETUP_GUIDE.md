# SETUP GUIDE

## Prerequisites

Before starting, ensure you have:

- Python 3.8 or higher
- Node.js 16 or higher
- npm 8 or higher
- Git (optional, for version control)

## Step-by-Step Setup

### 1. Extract/Clone the Project

```bash
# If downloaded as ZIP
unzip Retail-Analytics-App.zip
cd Retail-Analytics-App

# Or clone from git
git clone <repository-url>
cd Retail-Analytics-App
```

### 2. Backend Setup (Python)

#### Windows:
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

#### macOS/Linux:
```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

#### Verify Installation:
```bash
python -c "import fastapi; import pandas; import xgboost; print('✓ All dependencies installed')"
```

### 3. Frontend Setup (Node.js)

```bash
cd frontend

# Install npm dependencies
npm install

# Verify installation
npm list react
```

### 4. Run the Application

Open **two terminal windows**:

#### Terminal 1 - Backend:
```bash
# Make sure you're in the Retail-Analytics-App directory
cd backend

# Activate Python virtual environment (if not already active)
# Windows: ..\venv\Scripts\activate
# macOS/Linux: source ../venv/bin/activate

# Start FastAPI server
python main.py

# You should see:
# Uvicorn running on http://0.0.0.0:8000
```

#### Terminal 2 - Frontend:
```bash
# Make sure you're in the Retail-Analytics-App/frontend directory
cd frontend

# Start development server
npm run dev

# You should see:
# VITE v5.0.0 ready in XXX ms
# ➜  Local:   http://localhost:5173/
```

### 5. Access the Application

Open your web browser and navigate to:
```
http://localhost:5173
```

You should see the Retail Sales Forecasting dashboard.

## Quick Test

### Using the Test Script

```bash
# Back in the main project directory (not frontend or backend)
python test_pipeline.py
```

This will:
1. Upload sample data
2. Run preprocessing
3. Train models
4. Generate forecasts
5. Create insights
6. Generate recommendations

### Using cURL

```bash
# Check API health
curl http://localhost:8000/health

# Upload sample data
curl -X POST "http://localhost:8000/api/upload" \
  -F "file=@data/sample_sales_data.csv"
```

## Troubleshooting

### Python Issues

**Error: "Python is not installed"**
- Download Python from https://www.python.org/
- During installation, check "Add Python to PATH"

**Error: "No module named 'fastapi'"**
```bash
# Ensure virtual environment is activated
# Then reinstall dependencies
pip install -r requirements.txt --upgrade
```

**Error: "Port 8000 already in use"**
```bash
# Kill the process using port 8000
# Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :8000
kill -9 <PID>
```

### Node/Frontend Issues

**Error: "npm command not found"**
- Download Node.js from https://nodejs.org/
- Choose LTS version

**Error: "EACCES: permission denied"**
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**Error: "Port 5173 already in use"**
- Vite will automatically try the next available port
- Check console output for the actual port

### Connection Issues

**Error: "Cannot connect to API"**
1. Ensure backend is running (Terminal 1)
2. Check API is accessible: http://localhost:8000/health
3. Verify frontend is looking for correct API URL

**Error: "CORS error"**
- Backend should automatically handle CORS
- If issues persist, check `backend/main.py` CORS configuration

## Project Organization Tips

### Data Management
- Store all datasets in `data/` folder
- Use consistent column naming: `date`, `sales`, `store`, etc.
- Keep raw and processed data separate

### Model Management
- Models are stored in memory (can be extended to disk)
- To save models: Use `forecaster.save_model(path)`
- To load models: Use `forecaster.load_model(path)`

### Configuration
- Backend settings in `backend/config.py`
- Frontend API URL in `frontend/src/App.jsx`
- Environment variables in `.env` file

## Development Workflow

### Adding New Features

1. **Backend:** Add endpoint in `backend/routes/`
2. **Service Layer:** Add logic in `backend/services/`
3. **Frontend:** Create component in `frontend/src/components/`
4. **Integration:** Update `frontend/src/App.jsx`
5. **Testing:** Use `test_pipeline.py` or manual cURL tests

### Code Style

**Python:**
- Follow PEP 8 guidelines
- Use type hints
- Add docstrings

**JavaScript/React:**
- Use functional components with hooks
- Add prop documentation
- Follow ESLint rules

## Building for Production

### Backend

```bash
# Create optimized build
pip freeze > requirements-prod.txt

# Use gunicorn for production
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 backend.main:app
```

### Frontend

```bash
cd frontend

# Create optimized build
npm run build

# Output in /dist folder
# Deploy dist/ folder to web server
```

## Next Steps

1. ✅ Complete setup above
2. ✅ Upload sample data from `data/sample_sales_data.csv`
3. ✅ Review auto-generated insights
4. ✅ Test forecasting with different horizons
5. ✅ Explore business recommendations
6. ✅ Customize with your own datasets

## Support

- Check README.md for detailed documentation
- Review API_RESPONSES.md for API examples
- Check individual component .py/.jsx files for inline documentation
- Review error messages carefully (they indicate the issue)

## Additional Resources

- FastAPI Docs: http://localhost:8000/docs (when backend running)
- React Docs: https://react.dev/
- xgboost Documentation: https://xgboost.readthedocs.io/
- Pandas Guide: https://pandas.pydata.org/docs/

Enjoy the Retail Sales Forecasting Platform! 🚀
