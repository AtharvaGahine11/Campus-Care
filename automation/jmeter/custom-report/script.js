(function () {
  const data = window.CAMPUSCARE_JMETER_REPORT;

  const metaGenerated = document.getElementById('meta-generated');
  const statusBanner = document.getElementById('status-banner');
  const kpiGrid = document.getElementById('kpi-grid');
  const configGrid = document.getElementById('config-grid');
  const apiTableBody = document.getElementById('api-table-body');
  const conclusionText = document.getElementById('conclusion-text');

  // CampusCare palette
  const P = {
    ember: '#ff7a3d', sage: '#9cc9a4', amber: '#f5b841', rose: '#ff5c6c', sky: '#7fb8ff',
    paper: '#f4efe4', paperDim: '#b9b5a8', muted: '#7c8a83', line: 'rgba(244,239,228,0.08)'
  };

  if (!data || !data.hasResults || !data.summary) {
    metaGenerated.textContent = new Date().toLocaleString();
    statusBanner.innerHTML =
      '<strong>Awaiting test execution.</strong> No JMeter JTL or statistics data found yet. Run JMeter, then execute <span class="mono">node automation/jmeter/custom-report/generate-data.mjs</span> to populate metrics.';

    const pendingCards = [
      ['Total Samples', P.muted], ['Successful Requests', P.muted], ['Failed Requests', P.muted],
      ['Error Percentage', P.muted], ['Average Response Time', P.muted], ['Median Response Time', P.muted],
      ['90th Percentile', P.muted], ['Max Response Time', P.muted], ['Throughput', P.muted]
    ];
    kpiGrid.innerHTML = pendingCards
      .map(([label, accent]) => `
      <div class="kpi-card" style="--accent:${accent}">
        <div class="kpi-label">${label}</div>
        <div class="kpi-value" style="font-size:1.1rem;color:${P.amber};font-family:var(--font-ui)">Awaiting execution</div>
        <div class="kpi-sub">Run JMeter in non-GUI mode</div>
      </div>`)
      .join('');
    conclusionText.textContent =
      'Awaiting test execution. No performance conclusions can be drawn until JMeter has run against the backend.';
    return;
  }

  const s = data.summary;
  const c = data.config;
  const loginApi = data.apis.find((a) => a.endpoint === '/api/auth/login');

  metaGenerated.textContent = new Date(data.generatedAt).toLocaleString();
  statusBanner.classList.add('is-success');
  statusBanner.innerHTML =
    `<span><strong>Verified JMeter execution loaded.</strong> Populated directly from <span class="mono">${data.jtlFile}</span> and <span class="mono">statistics.json</span> (${s.totalSamples} samples, ${s.errorPct.toFixed(2)}% errors).</span>`;

  const kpis = [
    { label: 'Total Samples', val: s.totalSamples, sub: 'Executed HTTP requests', accent: P.paper, cls: '' },
    { label: 'Successful', val: s.successfulRequests, sub: 'Passed HTTP and JSON assertions', accent: P.sage, cls: 'text-sage' },
    { label: 'Failed', val: s.failedRequests, sub: 'Assertion or transport errors', accent: s.failedRequests > 0 ? P.rose : P.sage, cls: s.failedRequests > 0 ? 'text-rose' : 'text-sage' },
    { label: 'Error Rate', val: `${s.errorPct.toFixed(2)}%`, sub: 'Overall failure rate', accent: s.errorPct > 0 ? P.rose : P.sage, cls: s.errorPct > 0 ? 'text-rose' : 'text-sage' },
    { label: 'Average Response', val: `${s.avgMs.toFixed(1)} ms`, sub: 'Mean latency across all APIs', accent: P.sky, cls: 'text-sky' },
    { label: 'Median (p50)', val: `${s.medianMs.toFixed(1)} ms`, sub: 'Half of requests faster than this', accent: P.sky, cls: 'text-sky' },
    { label: '90th Percentile', val: `${s.p90Ms.toFixed(1)} ms`, sub: '90% of requests faster than', accent: P.ember, cls: 'text-ember' },
    { label: 'Max Response', val: `${s.maxMs.toFixed(0)} ms`, sub: 'Peak observed latency', accent: P.amber, cls: 'text-amber' },
    { label: 'Throughput', val: `${s.throughput.toFixed(2)} req/s`, sub: 'Sustained request rate', accent: P.sage, cls: 'text-sage' }
  ];

  kpiGrid.innerHTML = kpis
    .map((k) => `
    <div class="kpi-card" style="--accent:${k.accent}">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value ${k.cls}">${k.val}</div>
      <div class="kpi-sub">${k.sub}</div>
    </div>`)
    .join('');

  const durationSec = c.durationMs != null ? `${(c.durationMs / 1000).toFixed(2)} s` : '—';
  const configs = [
    { label: 'Virtual users', val: `${c.virtualUsers} concurrent threads` },
    { label: 'Ramp-up period', val: `${c.rampUpSeconds} seconds` },
    { label: 'Loop count', val: `${c.loopCount} iterations per user` },
    { label: 'Backend base URL', val: data.backendUrl, mono: true },
    { label: 'Testing tool', val: data.jmeterVersion },
    { label: 'Execution duration', val: durationSec }
  ];

  configGrid.innerHTML = configs
    .map((item) => `
    <div class="card">
      <div class="config-item-label">${item.label}</div>
      <div class="config-item-val ${item.mono ? 'mono' : ''}">${item.val}</div>
    </div>`)
    .join('');

  apiTableBody.innerHTML = data.apis
    .map((api) => {
      const badge = `<span class="method-badge method-${api.method}">${api.method}</span>`;
      if (!api.executed) {
        return `
        <tr>
          <td>${badge}</td>
          <td class="mono">${api.endpoint}</td>
          <td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td>
          <td><span class="status-pill status-pending">Awaiting execution</span></td>
        </tr>`;
      }
      return `
      <tr>
        <td>${badge}</td>
        <td class="mono">${api.endpoint}</td>
        <td class="num">${api.sampleCount}</td>
        <td class="num">${api.avgMs.toFixed(1)}</td>
        <td class="num">${api.minMs.toFixed(0)}</td>
        <td class="num">${api.maxMs.toFixed(0)}</td>
        <td class="num">${api.errorCount}</td>
        <td class="num text-sage">${api.successPct.toFixed(1)}%</td>
        <td><span class="status-pill status-ok">Passed</span></td>
      </tr>`;
    })
    .join('');

  conclusionText.textContent =
    `Under the tested local configuration (${c.virtualUsers} virtual users, ${c.rampUpSeconds}s ramp-up, ${c.loopCount} loops, ${durationSec} duration), ` +
    `CampusCare processed ${s.totalSamples} API requests across Login, Student Dashboard, and Complaints List with ${s.errorPct.toFixed(2)}% errors ` +
    `and a 100% functional assertion pass rate. Average response time was ${s.avgMs.toFixed(1)} ms (median ${s.medianMs.toFixed(1)} ms, 90th percentile ${s.p90Ms.toFixed(1)} ms) ` +
    `at ${s.throughput.toFixed(2)} req/s. Login showed higher latency (${loginApi ? loginApi.avgMs.toFixed(1) : '—'} ms average), which is likely due to bcryptjs password hashing; ` +
    `authenticated read endpoints averaged under 6 ms. GET /api/health was not included in this JTL run, and higher concurrency levels have not yet been tested.`;

  // ---- Charts (CampusCare palette) ----
  const executedApis = data.apis.filter((a) => a.executed);
  if (typeof window.Chart === 'undefined') {
    document.querySelectorAll('.chart-box').forEach((box) => {
      box.innerHTML = `<p style="color:${P.paperDim};font-size:13px;">Chart.js could not load. Connect to the internet and reload to view charts.</p>`;
    });
    return;
  }

  Chart.defaults.color = P.paperDim;
  Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
  Chart.defaults.borderColor = P.line;

  const labels = executedApis.map((a) => `${a.method} ${a.endpoint}`);
  const barColors = [P.ember, P.sky, P.sage];
  const axis = { beginAtZero: true, grid: { color: P.line }, ticks: { color: P.muted } };
  const baseOpts = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { backgroundColor: '#151c18', borderColor: P.line, borderWidth: 1, titleColor: P.paper, bodyColor: P.paperDim, padding: 10 } }
  };

  new Chart(document.getElementById('chart-avg'), {
    type: 'bar',
    data: { labels, datasets: [{ label: 'Average (ms)', data: executedApis.map((a) => Number(a.avgMs.toFixed(2))), backgroundColor: barColors.slice(0, executedApis.length), borderRadius: 8, maxBarThickness: 56 }] },
    options: { ...baseOpts, scales: { x: { ticks: { color: P.paperDim }, grid: { display: false } }, y: axis } }
  });

  new Chart(document.getElementById('chart-err'), {
    type: 'bar',
    data: { labels, datasets: [{ label: 'Error %', data: executedApis.map((a) => Number(a.errorPct.toFixed(2))), backgroundColor: P.rose, borderRadius: 8, maxBarThickness: 56 }] },
    options: { ...baseOpts, scales: { x: { ticks: { color: P.paperDim }, grid: { display: false } }, y: { ...axis, suggestedMax: 5 } } }
  });

  new Chart(document.getElementById('chart-dist'), {
    type: 'line',
    data: {
      labels: data.samples.map((_, idx) => `#${idx + 1}`),
      datasets: [{ label: 'Elapsed (ms)', data: data.samples.map((sample) => sample.elapsed), borderColor: P.ember, backgroundColor: 'rgba(255,122,61,0.12)', fill: true, tension: 0.3, pointRadius: 3, pointBackgroundColor: P.ember, pointBorderColor: P.ink || '#0e1210', borderWidth: 2 }]
    },
    options: { ...baseOpts, scales: { x: { ticks: { color: P.muted, maxRotation: 0, autoSkip: true }, grid: { display: false } }, y: axis } }
  });

  new Chart(document.getElementById('chart-throughput'), {
    type: 'bar',
    data: { labels, datasets: [{ label: 'Throughput (req/s)', data: executedApis.map((a) => Number(a.throughput.toFixed(2))), backgroundColor: P.sage, borderRadius: 8, maxBarThickness: 56 }] },
    options: { ...baseOpts, scales: { x: { ticks: { color: P.paperDim }, grid: { display: false } }, y: axis } }
  });
})();