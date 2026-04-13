import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:3000';

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m'
};

async function test(description, url, expectedStatus, validator = null) {
  try {
    console.log(`\n${colors.blue}Testing: ${description}${colors.reset}`);
    console.log(`URL: ${url}`);
    
    const response = await fetch(url);
    const data = await response.json();
    
    const statusMatch = response.status === expectedStatus;
    const validatorPass = validator ? validator(data) : true;
    
    if (statusMatch && validatorPass) {
      console.log(`${colors.green}✓ PASS${colors.reset} (Status: ${response.status})`);
      console.log('Response:', JSON.stringify(data, null, 2));
      return true;
    } else {
      console.log(`${colors.red}✗ FAIL${colors.reset}`);
      if (!statusMatch) console.log(`  Expected status ${expectedStatus}, got ${response.status}`);
      if (!validatorPass) console.log(`  Response validation failed`);
      console.log('Response:', JSON.stringify(data, null, 2));
      return false;
    }
  } catch (error) {
    console.log(`${colors.red}✗ ERROR${colors.reset}: ${error.message}`);
    return false;
  }
}

async function runTests() {
  console.log(`${colors.yellow}
╔════════════════════════════════════════════════════════════════╗
║  HNG Backend Stage 0 - API Endpoint Tests                      ║
╚════════════════════════════════════════════════════════════════╝${colors.reset}\n`);

  let passed = 0;
  let total = 0;

  // Test 1: Health check
  total++;
  if (await test('Health Check', `${BASE_URL}/health`, 200, (data) => data.status === 'ok')) {
    passed++;
  }

  // Test 2: Success case - Common name
  total++;
  if (await test(
    'Success: Classify "john"',
    `${BASE_URL}/api/classify?name=john`,
    200,
    (data) => {
      return data.status === 'success' &&
             data.data.name === 'john' &&
             data.data.gender &&
             typeof data.data.probability === 'number' &&
             typeof data.data.sample_size === 'number' &&
             typeof data.data.is_confident === 'boolean' &&
             data.data.processed_at &&
             data.data.processed_at.includes('T');
    }
  )) {
    passed++;
  }

  // Test 3: Success case - Different name
  total++;
  if (await test(
    'Success: Classify "jane"',
    `${BASE_URL}/api/classify?name=jane`,
    200,
    (data) => {
      return data.status === 'success' &&
             data.data.name === 'jane' &&
             typeof data.data.is_confident === 'boolean';
    }
  )) {
    passed++;
  }

  // Test 4: Missing name parameter
  total++;
  if (await test(
    'Error: Missing name parameter',
    `${BASE_URL}/api/classify`,
    400,
    (data) => data.status === 'error' && data.message.includes('Missing or empty')
  )) {
    passed++;
  }

  // Test 5: Empty name parameter
  total++;
  if (await test(
    'Error: Empty name parameter',
    `${BASE_URL}/api/classify?name=`,
    400,
    (data) => data.status === 'error' && data.message.includes('Missing or empty')
  )) {
    passed++;
  }

  // Test 6: Confidence logic verification (high probability and high sample size)
  total++;
  if (await test(
    'Confidence: High probability + high sample size = true',
    `${BASE_URL}/api/classify?name=john`,
    200,
    (data) => {
      if (data.status === 'success') {
        const { probability, sample_size, is_confident } = data.data;
        const expectedConfident = probability >= 0.7 && sample_size >= 100;
        return is_confident === expectedConfident;
      }
      return true; // Skip if error
    }
  )) {
    passed++;
  }

  // Test 7: Timestamp format
  total++;
  if (await test(
    'Timestamp: ISO 8601 UTC format',
    `${BASE_URL}/api/classify?name=john`,
    200,
    (data) => {
      if (data.status === 'success') {
        const timestamp = data.data.processed_at;
        // Check if it's valid ISO 8601 UTC
        return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/.test(timestamp);
      }
      return true; // Skip if error
    }
  )) {
    passed++;
  }

  // Test 8: CORS headers
  total++;
  try {
    const response = await fetch(`${BASE_URL}/api/classify?name=john`);
    const corsHeader = response.headers.get('access-control-allow-origin');
    if (corsHeader === '*') {
      console.log(`\n${colors.blue}Testing: CORS Headers${colors.reset}`);
      console.log(`${colors.green}✓ PASS${colors.reset}`);
      console.log(`CORS Header: ${corsHeader}`);
      passed++;
    } else {
      console.log(`\n${colors.blue}Testing: CORS Headers${colors.reset}`);
      console.log(`${colors.red}✗ FAIL${colors.reset}`);
      console.log(`Expected '*', got '${corsHeader}'`);
    }
  } catch (error) {
    console.log(`\n${colors.blue}Testing: CORS Headers${colors.reset}`);
    console.log(`${colors.red}✗ ERROR${colors.reset}: ${error.message}`);
  }

  // Summary
  console.log(`\n${colors.yellow}
╔════════════════════════════════════════════════════════════════╗
║  Test Summary                                                  ║
╚════════════════════════════════════════════════════════════════╝${colors.reset}`);
  console.log(`${colors.green}Passed: ${passed}/${total}${colors.reset}`);
  
  if (passed === total) {
    console.log(`${colors.green}✓ All tests passed!${colors.reset}\n`);
    process.exit(0);
  } else {
    console.log(`${colors.red}✗ Some tests failed${colors.reset}\n`);
    process.exit(1);
  }
}

// Wait a moment for server to be ready, then run tests
console.log('Waiting for server to be ready...');
setTimeout(runTests, 1000);
