# CampusCare JMeter Performance Testing Guide (macOS)

## Prerequisites
- Apache JMeter installed (`brew install jmeter`)
- CampusCare backend running on `http://localhost:5001`

## Default Test Parameters
| Parameter | Default | Description |
|---|---|---|
| `threads` | `5` | Number of virtual users |
| `rampup` | `5` | Ramp-up period in seconds |
| `loops` | `2` | Iterations per virtual user |
| `host` | `localhost` | Backend hostname |
| `port` | `5001` | Backend port |

## 1. Run Non-GUI Load Test & Generate HTML Dashboard
```bash
rm -rf reports/jmeter-html reports/jmeter-results.jtl
jmeter -n \
  -t automation/jmeter/CampusCare_Performance_Test.jmx \
  -l reports/jmeter-results.jtl \
  -e -o reports/jmeter-html
```

## 2. Run with Custom Higher Load
```bash
rm -rf reports/jmeter-html reports/jmeter-results.jtl
jmeter -n \
  -t automation/jmeter/CampusCare_Performance_Test.jmx \
  -Jthreads=15 -Jrampup=10 -Jloops=3 \
  -l reports/jmeter-results.jtl \
  -e -o reports/jmeter-html
```

## 3. Open the HTML Dashboard
```bash
open reports/jmeter-html/index.html
```

## Key Metrics Captured
- **Average Response Time** (ms)
- **Median (50th Percentile)** (ms)
- **90th Percentile** (ms)
- **Throughput** (requests/sec)
- **Error Percentage** (%)
