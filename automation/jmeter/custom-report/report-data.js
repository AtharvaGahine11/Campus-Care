// Auto-generated from reports/jmeter-results.jtl and reports/jmeter-html/statistics.json
window.CAMPUSCARE_JMETER_REPORT = {
  "generatedAt": "2026-12-10T04:57:48.223Z",
  "jmeterVersion": "Apache JMeter 5.6.3",
  "testPlan": "automation/jmeter/CampusCare_Performance_Test.jmx",
  "jtlFile": "reports/jmeter-results.jtl",
  "htmlDashboard": "reports/jmeter-html/index.html",
  "backendUrl": "http://localhost:5001",
  "config": {
    "virtualUsers": 5,
    "rampUpSeconds": 5,
    "loopCount": 2,
    "durationMs": 4213
  },
  "hasResults": true,
  "summary": {
    "totalSamples": 30,
    "failedRequests": 0,
    "successfulRequests": 30,
    "errorPct": 0,
    "avgMs": 36.699999999999996,
    "medianMs": 6,
    "p90Ms": 102.9,
    "minMs": 4,
    "maxMs": 196,
    "throughput": 7.120816520294327
  },
  "apis": [
    {
      "method": "GET",
      "endpoint": "/api/health",
      "label": "GET /api/health",
      "executed": false,
      "sampleCount": null,
      "avgMs": null,
      "minMs": null,
      "maxMs": null,
      "medianMs": null,
      "p90Ms": null,
      "errorCount": null,
      "errorPct": null,
      "successPct": null,
      "throughput": null
    },
    {
      "method": "POST",
      "endpoint": "/api/auth/login",
      "label": "1. POST Student Login API",
      "executed": true,
      "sampleCount": 10,
      "avgMs": 95.19999999999999,
      "minMs": 66,
      "maxMs": 196,
      "medianMs": 88,
      "p90Ms": 187.00000000000003,
      "errorCount": 0,
      "errorPct": 0,
      "successPct": 100,
      "throughput": 2.3792529145848205
    },
    {
      "method": "GET",
      "endpoint": "/api/dashboard/student",
      "label": "2. GET Student Dashboard API",
      "executed": true,
      "sampleCount": 10,
      "avgMs": 8.4,
      "minMs": 4,
      "maxMs": 47,
      "medianMs": 4,
      "p90Ms": 42.80000000000001,
      "errorCount": 0,
      "errorPct": 0,
      "successPct": 100,
      "throughput": 2.504382669671926
    },
    {
      "method": "GET",
      "endpoint": "/api/complaints",
      "label": "3. GET Student Complaints List API",
      "executed": true,
      "sampleCount": 10,
      "avgMs": 6.499999999999999,
      "minMs": 4,
      "maxMs": 15,
      "medianMs": 5.5,
      "p90Ms": 14.300000000000002,
      "errorCount": 0,
      "errorPct": 0,
      "successPct": 100,
      "throughput": 2.5316455696202533
    }
  ],
  "samples": [
    {
      "timeStamp": 1796878660138,
      "elapsed": 196,
      "label": "1. POST Student Login API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/auth/login",
      "latency": 190
    },
    {
      "timeStamp": 1796878660353,
      "elapsed": 47,
      "label": "2. GET Student Dashboard API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/dashboard/student",
      "latency": 47
    },
    {
      "timeStamp": 1796878660401,
      "elapsed": 15,
      "label": "3. GET Student Complaints List API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/complaints",
      "latency": 15
    },
    {
      "timeStamp": 1796878660417,
      "elapsed": 74,
      "label": "1. POST Student Login API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/auth/login",
      "latency": 74
    },
    {
      "timeStamp": 1796878660492,
      "elapsed": 4,
      "label": "2. GET Student Dashboard API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/dashboard/student",
      "latency": 4
    },
    {
      "timeStamp": 1796878660497,
      "elapsed": 8,
      "label": "3. GET Student Complaints List API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/complaints",
      "latency": 8
    },
    {
      "timeStamp": 1796878661172,
      "elapsed": 102,
      "label": "1. POST Student Login API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/auth/login",
      "latency": 102
    },
    {
      "timeStamp": 1796878661277,
      "elapsed": 4,
      "label": "2. GET Student Dashboard API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/dashboard/student",
      "latency": 4
    },
    {
      "timeStamp": 1796878661282,
      "elapsed": 5,
      "label": "3. GET Student Complaints List API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/complaints",
      "latency": 4
    },
    {
      "timeStamp": 1796878661288,
      "elapsed": 66,
      "label": "1. POST Student Login API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/auth/login",
      "latency": 66
    },
    {
      "timeStamp": 1796878661355,
      "elapsed": 4,
      "label": "2. GET Student Dashboard API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/dashboard/student",
      "latency": 3
    },
    {
      "timeStamp": 1796878661359,
      "elapsed": 5,
      "label": "3. GET Student Complaints List API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/complaints",
      "latency": 5
    },
    {
      "timeStamp": 1796878662147,
      "elapsed": 103,
      "label": "1. POST Student Login API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/auth/login",
      "latency": 103
    },
    {
      "timeStamp": 1796878662251,
      "elapsed": 5,
      "label": "2. GET Student Dashboard API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/dashboard/student",
      "latency": 5
    },
    {
      "timeStamp": 1796878662257,
      "elapsed": 6,
      "label": "3. GET Student Complaints List API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/complaints",
      "latency": 6
    },
    {
      "timeStamp": 1796878662265,
      "elapsed": 68,
      "label": "1. POST Student Login API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/auth/login",
      "latency": 68
    },
    {
      "timeStamp": 1796878662335,
      "elapsed": 4,
      "label": "2. GET Student Dashboard API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/dashboard/student",
      "latency": 4
    },
    {
      "timeStamp": 1796878662340,
      "elapsed": 7,
      "label": "3. GET Student Complaints List API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/complaints",
      "latency": 7
    },
    {
      "timeStamp": 1796878663166,
      "elapsed": 106,
      "label": "1. POST Student Login API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/auth/login",
      "latency": 106
    },
    {
      "timeStamp": 1796878663274,
      "elapsed": 4,
      "label": "2. GET Student Dashboard API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/dashboard/student",
      "latency": 4
    },
    {
      "timeStamp": 1796878663279,
      "elapsed": 6,
      "label": "3. GET Student Complaints List API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/complaints",
      "latency": 6
    },
    {
      "timeStamp": 1796878663286,
      "elapsed": 68,
      "label": "1. POST Student Login API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/auth/login",
      "latency": 67
    },
    {
      "timeStamp": 1796878663356,
      "elapsed": 4,
      "label": "2. GET Student Dashboard API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/dashboard/student",
      "latency": 4
    },
    {
      "timeStamp": 1796878663361,
      "elapsed": 4,
      "label": "3. GET Student Complaints List API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/complaints",
      "latency": 4
    },
    {
      "timeStamp": 1796878664160,
      "elapsed": 102,
      "label": "1. POST Student Login API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/auth/login",
      "latency": 102
    },
    {
      "timeStamp": 1796878664263,
      "elapsed": 4,
      "label": "2. GET Student Dashboard API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/dashboard/student",
      "latency": 4
    },
    {
      "timeStamp": 1796878664268,
      "elapsed": 5,
      "label": "3. GET Student Complaints List API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/complaints",
      "latency": 5
    },
    {
      "timeStamp": 1796878664274,
      "elapsed": 67,
      "label": "1. POST Student Login API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/auth/login",
      "latency": 67
    },
    {
      "timeStamp": 1796878664342,
      "elapsed": 4,
      "label": "2. GET Student Dashboard API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/dashboard/student",
      "latency": 4
    },
    {
      "timeStamp": 1796878664347,
      "elapsed": 4,
      "label": "3. GET Student Complaints List API",
      "responseCode": "200",
      "success": true,
      "url": "http://localhost:5001/api/complaints",
      "latency": 4
    }
  ]
};
