from flask import Flask, request, jsonify
from datetime import datetime, timezone
import requests

app = Flask(__name__)


# CORS middleware
@app.after_request
def add_cors_headers(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Methods'] = 'GET, OPTIONS'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type'
    return response


@app.route('/api/classify', methods=['GET', 'OPTIONS'])
def classify():
    if request.method == 'OPTIONS':
        return '', 200

    name = request.args.get('name')

    # Validation: Check if name parameter exists and is not empty
    if not name:
        return jsonify({'status': 'error', 'message': 'Missing or empty name parameter'}), 400

    # Call Genderize API
    try:
        genderize_url = f'https://api.genderize.io?name={requests.utils.quote(name)}'
        resp = requests.get(genderize_url, timeout=10)
    except requests.RequestException:
        return jsonify({'status': 'error', 'message': 'Upstream API error'}), 502

    if not resp.ok:
        return jsonify({'status': 'error', 'message': 'Upstream API error'}), 502

    data = resp.json()

    # Edge case: gender is null or count is 0
    if data.get('gender') is None or data.get('count', 0) == 0:
        return jsonify({'status': 'error', 'message': 'No prediction available for the provided name'}), 200

    probability = data['probability']
    sample_size = data['count']

    # Compute is_confident: both conditions must pass
    is_confident = probability >= 0.7 and sample_size >= 100

    # Generate processed_at timestamp in ISO 8601 UTC
    processed_at = datetime.now(timezone.utc).isoformat()

    return jsonify({
        'status': 'success',
        'data': {
            'name': data['name'],
            'gender': data['gender'],
            'probability': probability,
            'sample_size': sample_size,
            'is_confident': is_confident,
            'processed_at': processed_at
        }
    }), 200


@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok'}), 200


if __name__ == '__main__':
    import os
    port = int(os.environ.get('PORT', 3000))
    app.run(host='0.0.0.0', port=port)
