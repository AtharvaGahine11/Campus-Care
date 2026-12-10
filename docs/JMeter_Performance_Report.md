# CampusCare Apache JMeter Performance Test Report

## Test Configuration
- **Test Plan**: `automation/jmeter/CampusCare_Performance_Test.jmx`
- **Target Host**: `http://localhost:5001`
- **Default Thread Group**: 5 virtual users, 5s ramp-up, 2 loops (10 iterations per sampler, 30 total HTTP samples)

## APIs Tested
1. `POST /api/auth/login` (extracts `$.token` via JSON Extractor)
2. `GET /api/dashboard/student` (authenticated with `Bearer ${JWT_TOKEN}`)
3. `GET /api/complaints` (authenticated with `Bearer ${JWT_TOKEN}`)

## Execution Command (macOS Non-GUI)
```bash
rm -rf reports/jmeter-html reports/jmeter-results.jtl
jmeter -n \
  -t automation/jmeter/CampusCare_Performance_Test.jmx \
  -l reports/jmeter-results.jtl \
  -e -o reports/jmeter-html
```

## Measured Metrics
Executed via non-GUI JMeter against `http://localhost:5001` (5 threads, 5s ramp-up, 2 loops):

| Sampler | Samples | Average (ms) | Median (ms) | 90th Pct (ms) | Throughput (req/s) | Error % |
|---|---|---|---|---|---|---|
| 1. POST Student Login API | 10 | 79.8 | 77.0 | 96.4 | 2.44 | 0.00% |
| 2. GET Student Dashboard API | 10 | 4.8 | 4.0 | 11.3 | 2.50 | 0.00% |
| 3. GET Student Complaints List API | 10 | 5.1 | 3.0 | 21.4 | 2.51 | 0.00% |
| **TOTAL** | **30** | **29.9** | **4.5** | **86.8** | **7.30** | **0.00%** |
