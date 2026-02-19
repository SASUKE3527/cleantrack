# CleanSight 🌱

**Report. Detect. Predict. Clean.**

CleanSight is an AI-powered waste management application that enables citizens to report garbage, visualize hotspots through interactive heatmaps, and predict future dumping zones using machine learning.

## Features

### 🟢 1. Splash / Home Screen
- App branding with CleanSight logo
- Navigation to all main features
- Statistics dashboard showing impact metrics

### 🟢 2. Report Garbage Screen (Main Feature)
- 📷 Camera capture for garbage photos
- 📍 Auto GPS location detection
- 🗂️ Waste type classification (Plastic, Organic, Construction, E-waste)
- ⚠️ Severity slider (Low/Medium/High)
- 📝 Optional description field
- One-click submission

### 🟢 3. AI Verification Screen
- Real-time image analysis
- Garbage detection verification
- Waste category classification
- Confidence scoring
- Automatic validation feedback

### 🟢 4. Map / Hotspot Screen (Visualization)
- Interactive city map with OpenStreetMap
- Color-coded markers (Red/Yellow/Green)
- Live heatmap overlay
- Filters: Time, Waste Type, Severity
- Tap markers for report details

### 🟢 5. Prediction Screen (Future Hotspots)
- AI-powered prediction zones
- Dashed circles for risk areas
- Probability percentages
- Time-based predictions (24h/48h/week)
- ML-driven hotspot forecasting

### 🟢 6. Rewards / Gamification Screen
- Points system for reports
- Badge tiers: Bronze → Silver → Gold → Platinum
- Leaderboard with top contributors
- Achievement unlocks
- Streak tracking

## Tech Stack

### Frontend
- React 19 + TypeScript
- Vite (Build tool)
- Tailwind CSS (Styling)
- React-Leaflet (Maps)
- Leaflet.heat (Heatmap visualization)
- Lucide React (Icons)

### Backend
- Node.js + Express
- SQLite (Database)
- Multer (File uploads)
- CORS enabled
- AI Verification Service (Mock ML)

## Project Structure

```
├── src/
│   ├── App.tsx                    # Main application component
│   ├── main.tsx                   # Entry point
│   ├── index.css                  # Global styles
│   ├── utils/
│   │   └── cn.ts                  # Tailwind class utility
│   ├── components/
│   │   └── NavBar.tsx             # Navigation component
│   └── screens/
│       ├── HomeScreen.tsx         # Landing page
│       ├── ReportScreen.tsx       # Garbage reporting
│       ├── AIVerificationScreen.tsx # AI analysis
│       ├── MapScreen.tsx          # Heatmap visualization
│       ├── PredictionScreen.tsx   # Future hotspots
│       └── RewardsScreen.tsx      # Gamification
├── server/
│   ├── index.js                   # Express server
│   ├── database.js                # SQLite setup
│   ├── aiService.js               # AI verification logic
│   └── package.json               # Server dependencies
├── index.html                     # HTML entry
├── package.json                   # Frontend dependencies
└── README.md                      # This file
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/reports` | Get all reports |
| POST | `/api/reports` | Submit new report |
| POST | `/api/verify/:id` | AI verify report |
| GET | `/api/heatmap` | Get heatmap data |
| GET | `/api/users/:id` | Get user profile |
| GET | `/api/leaderboard` | Get leaderboard |
| GET | `/api/predictions` | Get AI predictions |
| GET | `/api/stats` | Get statistics |

## Running the Application

### Prerequisites
- Node.js 18+
- npm or yarn

### Frontend
```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build
```

### Backend
```bash
cd server

# Install dependencies
npm install

# Start server
npm start

# Development with hot reload
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend on `http://localhost:3001`.

## Screenshots

### Home Screen
The landing page showcases the app's features with statistics and navigation cards.

### Report Screen
Users can capture photos, get auto-location, select waste type, and set severity.

### AI Verification
Shows real-time analysis with confidence scores and validation results.

### Map View
Interactive heatmap with color-coded markers and filtering options.

### Predictions
AI-powered future hotspot predictions with risk levels and timeframes.

### Rewards
Gamification with points, badges, and leaderboard.

## Future Enhancements

- [ ] Real AI/ML model integration (TensorFlow.js)
- [ ] Push notifications for nearby reports
- [ ] Social sharing features
- [ ] Municipal authority dashboard
- [ ] Route optimization for cleanup crews
- [ ] Offline support with service workers
- [ ] Multi-language support

## License

MIT License - feel free to use for your projects!

## Contributors

Built for hackathons and environmental initiatives. Let's keep our cities clean! 🌍