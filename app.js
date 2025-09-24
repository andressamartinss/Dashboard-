// app.js - lógica do dashboard
let chart;
let live = true;
let intervalId = null;
let rate = 1000;

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString();
}

async function initChart() {
  const ctx = document.getElementById('chart').getContext('2d');
  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: [],
      datasets: [{
        label: 'Valor',
        data: [],
        fill: true,
        tension: 0.25,
        pointRadius: 2
      }]
    },
    options: {
      animation: false,
      responsive: true,
      scales: {
        x: { display: true },
        y: { beginAtZero: false }
      }
    }
  });
}

async function loadInitial() {
  const points = await getLastNPoints(200);
  points.reverse(); // oldest first
  for (const p of points) pushToChart(p, false);
  refreshPointsList();
}

function pushToChart(point, shiftIfNeeded=true) {
  const label = formatTime(point.timestamp);
  chart.data.labels.push(label);
  chart.data.datasets[0].data.push(point.value);
  if (chart.data.labels.length > 200 && shiftIfNeeded) {
    chart.data.labels.shift();
    chart.data.datasets[0].data.shift();
  }
  chart.update('none');
}

async function refreshPointsList() {
  const list = document.getElementById('points-list');
  const points = await getLastNPoints(100);
  list.innerHTML = '';
  for (const p of points) {
    const li = document.createElement('li');
    li.className = 'p-2 rounded bg-gray-50 flex justify-between';
    li.innerHTML = `<span>${formatTime(p.timestamp)}</span><strong>${p.value}</strong>`;
    list.appendChild(li);
  }
}

function randomValue() {
  // simulate a real metric (e.g., CPU, temperature, etc.)
  return +(20 + Math.random()*10 + Math.sin(Date.now()/20000)*5).toFixed(2);
}

async function emitSimulatedPoint() {
  const v = randomValue();
  const ts = Date.now();
  await addDataPoint(v, ts);
  pushToChart({ value: v, timestamp: ts });
  refreshPointsList();
}

function startLive() {
  stopLive();
  intervalId = setInterval(emitSimulatedPoint, rate);
  document.getElementById('btn-toggle').textContent = 'Parar';
  live = true;
}

function stopLive() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  document.getElementById('btn-toggle').textContent = 'Iniciar';
  live = false;
}

document.addEventListener('DOMContentLoaded', async () => {
  await initChart();
  await loadInitial();

  document.getElementById('rate').addEventListener('change', (e) => {
    rate = parseInt(e.target.value, 10);
    document.getElementById('rate-label').textContent = (rate/1000) + 's';
    if (live) startLive();
  });

  document.getElementById('btn-toggle').addEventListener('click', () => {
    if (live) stopLive();
    else startLive();
  });

  document.getElementById('btn-add').addEventListener('click', async () => {
    const valInput = document.getElementById('manual-value');
    const v = parseFloat(valInput.value);
    if (Number.isFinite(v)) {
      const ts = Date.now();
      await addDataPoint(v, ts);
      pushToChart({ value: v, timestamp: ts });
      refreshPointsList();
      valInput.value = '';
    } else {
      alert('Digite um número válido');
    }
  });

  document.getElementById('btn-clear').addEventListener('click', async () => {
    if (!confirm('Limpar todos os dados locais?')) return;
    await clearPoints();
    chart.data.labels = [];
    chart.data.datasets[0].data = [];
    chart.update();
    refreshPointsList();
  });

  // start live by default
  startLive();
});
