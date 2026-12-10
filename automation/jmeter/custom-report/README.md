# CampusCare Custom JMeter HTML Performance Report

## Structure
- `index.html` — Main dark-mode STQA performance dashboard (works directly via `file://` in Chrome and supports Print / Save as PDF).
- `style.css` — Laboratory dashboard styling and print rules.
- `script.js` — Renders KPI cards, configuration, API-wise breakdown, honest conclusion, and Chart.js visualizations.
- `generate-data.mjs` — Reads actual `reports/jmeter-results.jtl` and `reports/jmeter-html/statistics.json` and writes `report-data.js`.

## Open the Report on macOS
```bash
open /Users/atharvagahine/Desktop/CampusCare/automation/jmeter/custom-report/index.html
```

## Regenerate After a New JMeter Execution
1. Run JMeter non-GUI load test:
   ```bash
   cd /Users/atharvagahine/Desktop/CampusCare
   rm -rf reports/jmeter-html reports/jmeter-results.jtl
   jmeter -n -t automation/jmeter/CampusCare_Performance_Test.jmx -l reports/jmeter-results.jtl -e -o reports/jmeter-html
   ```
2. Refresh `report-data.js` from the new JMeter output:
   ```bash
   node automation/jmeter/custom-report/generate-data.mjs
   ```
3. Reload `automation/jmeter/custom-report/index.html` in Chrome.
