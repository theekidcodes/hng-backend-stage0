# HNG Backend Stage 0 - Genderize API Integration

A simple, fast, and reliable Node.js/Express backend that integrates with the Genderize API to classify names by gender.

## Project Overview

This is a submission for the **HNG Internship Backend Stage 0 Challenge**. The service provides a single GET endpoint that:
- Accepts a name as a query parameter
- Calls the external Genderize API
- Processes and transforms the response
- Returns structured data with confidence scoring

## Features

✅ Clean API design with proper HTTP status codes  
✅ Robust error handling for all edge cases  
✅ CORS enabled for cross-origin requests  
✅ Confidence logic (probability ≥ 0.7 AND sample_size ≥ 100)  
✅ ISO 8601 UTC timestamps  
✅ Fast response times (< 500ms excluding external API latency)  
✅ Health check endpoint for monitoring  

## Prerequisites

- Node.js v14 or higher
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/hng-backend-stage0.git
   cd hng-backend-stage0
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the server**
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:3000` by default.

## API Documentation

### Endpoint: Classify Name

**Request:**
```
GET /api/classify?name={name}
```

**Query Parameters:**
- `name` (required, string): The name to classify

**Success Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-13T14:30:45.123Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "status": "error",
  "message": "Missing or empty name parameter"
}
```

**Error Response (422 Unprocessable Entity):**
```json
{
  "status": "error",
  "message": "name is not a string"
}
```

**Error Response (200 with error status - No prediction available):**
```json
{
  "status": "error",
  "message": "No prediction available for the provided name"
}
```

**Error Response (500/502 Server Error):**
```json
{
  "status": "error",
  "message": "Internal server error"
}
```

### Health Check Endpoint

**Request:**
```
GET /health
```

**Response (200 OK):**
```json
{
  "status": "ok"
}
```

## Processing Rules

### Confidence Logic
The `is_confident` field is computed as:
```
is_confident = (probability >= 0.7) AND (sample_size >= 100)
```

**Both conditions must be true** for `is_confident` to be `true`. If either condition fails, it's `false`.

### Timestamp Generation
The `processed_at` field is generated on every request as the current UTC time in ISO 8601 format (e.g., `2026-04-13T14:30:45.123Z`).

### Data Extraction
The response from Genderize API is mapped as follows:
- `gender` → `gender` (unchanged)
- `probability` → `probability` (unchanged)
- `count` → `sample_size` (renamed field)
- `name` → `name` (unchanged)

## Error Handling

The endpoint properly handles all error cases:

1. **400 Bad Request**: Missing or empty `name` parameter
2. **422 Unprocessable Entity**: `name` parameter is not a string
3. **200 with error status**: Genderize API returns `gender: null` or `count: 0`
4. **500 Internal Server Error**: Unexpected server errors
5. **502 Bad Gateway**: Upstream Genderize API error

## Testing

### Using cURL

```bash
# Success case
curl "http://localhost:3000/api/classify?name=john"

# Missing name parameter
curl "http://localhost:3000/api/classify"

# Check health
curl "http://localhost:3000/health"
```

### Using JavaScript Fetch

```javascript
const response = await fetch('http://localhost:3000/api/classify?name=jane');
const data = await response.json();
console.log(data);
```

## Deployment

This project can be deployed to:
- **Vercel**: `npm run build` and push to GitHub
- **Railway**: Connect GitHub repo directly
- **Heroku**: Push with Procfile
- **AWS**: Deploy as Lambda or EC2
- **Replit**: Fork and run directly

### Environment Variables

- `PORT`: Server port (default: 3000)

### Deployment Checklist

- [ ] Server is live and accessible
- [ ] CORS headers are present
- [ ] Endpoint returns correct response format
- [ ] Error handling works as expected
- [ ] Tested from multiple networks
- [ ] Response time is under 500ms (excluding external API)
- [ ] Health check endpoint responds with 200
- [ ] README is clear and complete

## Code Structure

```
hng-backend-stage0/
├── server.js           # Main Express server
├── package.json        # Dependencies and scripts
├── README.md           # This file
└── .gitignore          # Git ignore rules
```

## Key Implementation Details

### CORS Configuration
```javascript
res.header('Access-Control-Allow-Origin', '*');
```

### External API Integration
The endpoint calls the Genderize API at `https://api.genderize.io` with the provided name parameter.

### Confidence Scoring
```javascript
const isConfident = probability >= 0.7 && sampleSize >= 100;
```

Both conditions must pass.

### ISO 8601 UTC Timestamps
```javascript
const processedAt = new Date().toISOString();
```

## Performance Notes

- Response time excludes external API latency
- No request caching to ensure fresh data
- Efficient parameter validation
- Minimal processing overhead

## Troubleshooting

**Port already in use:**
```bash
PORT=3001 npm start
```

**CORS errors:**
Ensure the `Access-Control-Allow-Origin` header is set to `*`.

**Upstream API timeout:**
The Genderize API typically responds within 100-200ms. If timeouts occur, check your network connection.

## License

MIT

## Support

For issues or questions, please create an issue on GitHub.

---

**Submission Details:**
- **Challenge**: HNG Internship Backend Stage 0
- **Deadline**: Thursday, 16th April 2026 | 11:59 PM GMT+1
- **Pass Mark**: 75/100 points
