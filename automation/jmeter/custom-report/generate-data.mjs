import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../../..');
const jtlPath = path.join(repoRoot, 'reports', 'jmeter-results.jtl');
const statsPath = path.join(repoRoot, 'reports', 'jmeter-html', 'statistics.json');
const outPath = path.join(__dirname, 'report-data.js');

const payload = {
  generatedAt: new Date().toISOString(),
  jmeterVersion: 'Apache JMeter 5.6.3',
  testPlan: 'automation/jmeter/CampusCare_Performance_Test.jmx',
  jtlFile: 'reports/jmeter-results.jtl',
  htmlDashboard: 'reports/jmeter-html/index.html',
  backendUrl: 'http://localhost:5001',
  config: {
    virtualUsers: 5,
    rampUpSeconds: 5,
    loopCount: 2,
    durationMs: null,
  },
  hasResults: false,
  summary: null,
  apis: [],
  samples: [],
};

if (fs.existsSync(jtlPath)) {
  const raw = fs.readFileSync(jtlPath, 'utf8').trim();
  const lines = raw.split(/\r?\n/).filter(Boolean);
  if (lines.length > 1) {
    const headers = lines[0].split(',');
    const idx = (name) => headers.indexOf(name);
    const parsed = lines.slice(1).map((line) => {
      const cols = line.split(',');
      return {
        timeStamp: Number(cols[idx('timeStamp')]),
        elapsed: Number(cols[idx('elapsed')]),
        label: cols[idx('label')],
        responseCode: cols[idx('responseCode')],
        success: cols[idx('success')] === 'true',
        url: cols[idx('URL')],
        latency: Number(cols[idx('Latency')]),
      };
    });

    payload.samples = parsed;
    payload.hasResults = parsed.length > 0;

    if (parsed.length > 0) {
      const start = Math.min(...parsed.map((s) => s.timeStamp));
      const end = Math.max(...parsed.map((s) => s.timeStamp + s.elapsed));
      payload.config.durationMs = end - start;
    }
  }
}

if (fs.existsSync(statsPath)) {
  const stats = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
  const total = stats.Total;
  if (total) {
    payload.summary = {
      totalSamples: total.sampleCount,
      failedRequests: total.errorCount,
      successfulRequests: total.sampleCount - total.errorCount,
      errorPct: total.errorPct,
      avgMs: total.meanResTime,
      medianMs: total.medianResTime,
      p90Ms: total.pct1ResTime,
      minMs: total.minResTime,
      maxMs: total.maxResTime,
      throughput: total.throughput,
    };
  }

  const endpointCatalog = [
    { method: 'GET', endpoint: '/api/health', label: 'GET /api/health' },
    { method: 'POST', endpoint: '/api/auth/login', label: '1. POST Student Login API' },
    { method: 'GET', endpoint: '/api/dashboard/student', label: '2. GET Student Dashboard API' },
    { method: 'GET', endpoint: '/api/complaints', label: '3. GET Student Complaints List API' },
  ];

  payload.apis = endpointCatalog.map((item) => {
    const st = stats[item.label];
    if (!st) {
      return {
        ...item,
        executed: false,
        sampleCount: null,
        avgMs: null,
        minMs: null,
        maxMs: null,
        medianMs: null,
        p90Ms: null,
        errorCount: null,
        errorPct: null,
        successPct: null,
        throughput: null,
      };
    }
    const successPct = ((st.sampleCount - st.errorCount) / st.sampleCount) * 100;
    return {
      ...item,
      executed: true,
      sampleCount: st.sampleCount,
      avgMs: st.meanResTime,
      minMs: st.minResTime,
      maxMs: st.maxResTime,
      medianMs: st.medianResTime,
      p90Ms: st.pct1ResTime,
      errorCount: st.errorCount,
      errorPct: st.errorPct,
      successPct,
      throughput: st.throughput,
    };
  });
}

fs.writeFileSync(
  outPath,
  `// Auto-generated from reports/jmeter-results.jtl and reports/jmeter-html/statistics.json\nwindow.CAMPUSCARE_JMETER_REPORT = ${JSON.stringify(payload, null, 2)};\n`,
  'utf8'
);

console.log(`Wrote ${outPath} (hasResults=${payload.hasResults}, samples=${payload.samples.length})`);
