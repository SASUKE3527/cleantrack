const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('./database');
const aiService = require('./aiService');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'report-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed'));
  }
});

// Routes

// Get all reports
app.get('/api/reports', (req, res) => {
  const { waste_type, severity, status, days } = req.query;
  let query = 'SELECT * FROM reports WHERE 1=1';
  const params = [];

  if (waste_type && waste_type !== 'all') {
    query += ' AND waste_type = ?';
    params.push(waste_type);
  }
  if (severity && severity !== 'all') {
    query += ' AND severity = ?';
    params.push(severity);
  }
  if (status && status !== 'all') {
    query += ' AND status = ?';
    params.push(status);
  }
  if (days) {
    query += ' AND created_at >= datetime("now", "-' + days + ' days")';
  }

  query += ' ORDER BY created_at DESC';

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Get heatmap data
app.get('/api/heatmap', (req, res) => {
  const { days } = req.query;
  let query = 'SELECT latitude, longitude, severity FROM reports WHERE ai_verified = 1';
  
  if (days) {
    query += ' AND created_at >= datetime("now", "-' + days + ' days")';
  }

  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const heatmapData = aiService.generateHeatmapData(rows);
    res.json(heatmapData);
  });
});

// Submit new report
app.post('/api/reports', upload.single('image'), (req, res) => {
  const { latitude, longitude, address, waste_type, severity, description, user_id } = req.body;
  const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

  db.run(
    `INSERT INTO reports (image_path, latitude, longitude, address, waste_type, severity, description, user_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [imagePath, latitude, longitude, address, waste_type, severity, description, user_id || 1],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      
      // Update user points
      db.run(
        'UPDATE users SET points = points + 10, reports_count = reports_count + 1 WHERE id = ?',
        [user_id || 1]
      );

      res.json({
        id: this.lastID,
        message: 'Report submitted successfully',
        imagePath
      });
    }
  );
});

// AI Verification
app.post('/api/verify/:reportId', async (req, res) => {
  const { reportId } = req.params;
  
  db.get('SELECT * FROM reports WHERE id = ?', [reportId], async (err, report) => {
    if (err || !report) {
      return res.status(404).json({ error: 'Report not found' });
    }

    try {
      const aiResult = await aiService.analyzeImage(report.image_path);
      
      if (aiResult.detected) {
        db.run(
          `UPDATE reports SET ai_verified = 1, ai_category = ?, ai_confidence = ? WHERE id = ?`,
          [aiResult.category, aiResult.confidence, reportId]
        );
      }

      res.json(aiResult);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
});

// Get user profile
app.get('/api/users/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(row);
  });
});

// Get leaderboard
app.get('/api/leaderboard', (req, res) => {
  db.all('SELECT * FROM users ORDER BY points DESC LIMIT 10', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Get predictions
app.get('/api/predictions', async (req, res) => {
  try {
    const predictions = await aiService.predictHotspots();
    res.json(predictions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update report status
app.patch('/api/reports/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  db.run('UPDATE reports SET status = ? WHERE id = ?', [status, id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Report updated', changes: this.changes });
  });
});

// Get statistics
app.get('/api/stats', (req, res) => {
  db.get(`
    SELECT 
      COUNT(*) as total_reports,
      SUM(CASE WHEN status = 'resolved' THEN 1 ELSE 0 END) as resolved_reports,
      SUM(CASE WHEN ai_verified = 1 THEN 1 ELSE 0 END) as ai_verified,
      COUNT(DISTINCT user_id) as active_users
    FROM reports
  `, [], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(row);
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`CleanSight server running on port ${PORT}`);
});

module.exports = app;