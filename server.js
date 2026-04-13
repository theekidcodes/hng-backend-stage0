import express from 'express';
import fetch from 'node-fetch';

const app = express();
const PORT = process.env.PORT || 3000;

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// GET /api/classify endpoint
app.get('/api/classify', async (req, res) => {
  try {
    const { name } = req.query;

    // Validation: Check if name parameter exists and is not empty
    if (!name) {
      return res.status(400).json({
        status: 'error',
        message: 'Missing or empty name parameter'
      });
    }

    // Validation: Check if name is a string
    if (typeof name !== 'string') {
      return res.status(422).json({
        status: 'error',
        message: 'name is not a string'
      });
    }

    // Call Genderize API
    const genderizeUrl = `https://api.genderize.io?name=${encodeURIComponent(name)}`;
    const response = await fetch(genderizeUrl);

    // Handle upstream errors
    if (!response.ok) {
      return res.status(502).json({
        status: 'error',
        message: 'Upstream API error'
      });
    }

    const data = await response.json();

    // Edge case: gender is null or count is 0
    if (data.gender === null || data.count === 0) {
      return res.status(200).json({
        status: 'error',
        message: 'No prediction available for the provided name'
      });
    }

    // Extract and process data
    const probability = data.probability;
    const sampleSize = data.count;

    // Compute is_confident: both conditions must pass
    const isConfident = probability >= 0.7 && sampleSize >= 100;

    // Generate processed_at timestamp in ISO 8601 UTC
    const processedAt = new Date().toISOString();

    // Return structured response
    return res.status(200).json({
      status: 'success',
      data: {
        name: data.name,
        gender: data.gender,
        probability: probability,
        sample_size: sampleSize,
        is_confident: isConfident,
        processed_at: processedAt
      }
    });

  } catch (error) {
    console.error('Server error:', error);
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// Health check endpoint (optional, useful for deployment)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
