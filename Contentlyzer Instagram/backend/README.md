# Instagram SEO Audit Backend

## Setup Instructions

1. **Install Python 3.10+**
   ```bash
   python --version  # Should be 3.10 or higher
   ```

2. **Install Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Run the Server**
   ```bash
   python main.py
   ```
   
   Or using uvicorn directly:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

4. **Test the API**
   - Open browser: http://localhost:8000
   - API docs: http://localhost:8000/docs
   - Test endpoint: http://localhost:8000/analyze/instagram
   - SEO report: http://localhost:8000/seo-report/instagram

## API Endpoints

- `GET /` - API info
- `GET /analyze/{username}` - Get Instagram profile data
- `GET /seo-report/{username}` - Get complete SEO audit report

## Deployment

### Option 1: Render
1. Push to GitHub
2. Connect to Render
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `python main.py`

### Option 2: Railway
1. Push to GitHub
2. Connect to Railway
3. Auto-deploys with Python detection

## Notes

- Uses `instaloader` for Instagram scraping
- Handles rate limiting gracefully
- CORS enabled for frontend integration
- Comprehensive SEO scoring system