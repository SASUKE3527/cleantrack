// AI Service for garbage detection and classification
class AIService {
  constructor() {
    this.wasteCategories = ['Plastic', 'Organic', 'Construction', 'E-waste', 'Mixed'];
  }

  async analyzeImage(imagePath) {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock AI detection - in production, this would call a real ML model
    const isGarbage = Math.random() > 0.2; // 80% chance of detecting garbage
    
    if (!isGarbage) {
      return {
        detected: false,
        category: null,
        confidence: 0,
        severity: null,
        message: 'No garbage detected in image'
      };
    }

    const category = this.wasteCategories[Math.floor(Math.random() * this.wasteCategories.length)];
    const confidence = 0.7 + Math.random() * 0.28; // 70-98% confidence
    const severity = ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)];

    return {
      detected: true,
      category,
      confidence: parseFloat(confidence.toFixed(2)),
      severity,
      message: `Detected ${category} waste with ${(confidence * 100).toFixed(0)}% confidence`
    };
  }

  async predictHotspots() {
    // Generate prediction hotspots based on historical data
    const hotspots = [];
    const baseLocations = [
      { lat: 40.7128, lng: -74.0060, name: 'Downtown NYC' },
      { lat: 40.7580, lng: -73.9855, name: 'Times Square Area' },
      { lat: 40.6782, lng: -73.9442, name: 'Brooklyn' },
      { lat: 40.7489, lng: -73.9680, name: 'Midtown East' },
      { lat: 40.7614, lng: -73.9776, name: 'Central Park Area' }
    ];

    for (const base of baseLocations) {
      // Add some randomness to positions
      const lat = base.lat + (Math.random() - 0.5) * 0.02;
      const lng = base.lng + (Math.random() - 0.5) * 0.02;
      const probability = 0.6 + Math.random() * 0.35;
      
      hotspots.push({
        id: Math.floor(Math.random() * 1000000),
        latitude: lat,
        longitude: lng,
        risk_level: probability > 0.85 ? 'High' : probability > 0.7 ? 'Medium' : 'Low',
        probability: parseFloat(probability.toFixed(2)),
        predicted_for: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        location_name: base.name
      });
    }

    return hotspots;
  }

  generateHeatmapData(reports) {
    // Convert reports to heatmap points
    return reports.map(report => ({
      lat: report.latitude,
      lng: report.longitude,
      intensity: report.severity === 'High' ? 1.0 : report.severity === 'Medium' ? 0.6 : 0.3
    }));
  }
}

module.exports = new AIService();