/* =========================
   CHART SETUP (FIXED)
========================= */

function randomSignal() {
  return Math.random() * 100;
}

function createChart(canvasId, label, color) {
  const ctx = document.getElementById(canvasId).getContext("2d");

  return new Chart(ctx, {
    type: "line",
    data: {
      labels: Array(30).fill(""),
      datasets: [{
        label: label,
        data: Array.from({ length: 30 }, randomSignal),
        borderColor: color,
        borderWidth: 2,
        tension: 0.45,
        pointRadius: 0,
        fill: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      scales: {
        y: { beginAtZero: true }
      },
      plugins: {
        legend: { display: true }
      }
    }
  });
}

/* CREATE CHARTS */
const acousticChart = createChart("acousticChart", "Acoustic Signal", "#2563eb");
const imuChart = createChart("imuChart", "IMU / Vibration", "#16a34a");
const pressureChart = createChart("pressureChart", "Micro-Pressure", "#f97316");

/* UPDATE CHARTS */
function updateChart(chart) {
  chart.data.datasets[0].data.shift();
  chart.data.datasets[0].data.push(randomSignal());
  chart.update();
}

/* =========================
   AI + LIVE SIMULATION
========================= */

setInterval(() => {
  updateChart(acousticChart);
  updateChart(imuChart);
  updateChart(pressureChart);

  const risk = Math.random();

  const status = document.getElementById("statusBadge");
  const aiResult = document.getElementById("aiResult");
  const riskLevel = document.getElementById("riskLevel");
  const confidence = document.getElementById("confidence");

  if (risk > 0.8) {
    status.textContent = "ALERT";
    status.className = "status high";
    aiResult.textContent = "Possible Aspiration Risk";
    riskLevel.textContent = "High";
    riskLevel.className = "high";
    confidence.textContent = "78%";
  } else {
    status.textContent = "SAFE";
    status.className = "status safe";
    aiResult.textContent = "Normal Swallow";
    riskLevel.textContent = "Low";
    riskLevel.className = "low";
    confidence.textContent = "86%";
  }

}, 2000);

/* =========================
   DARK MODE
========================= */
document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("dark");
};

/* =========================
   VIEW SWITCH
========================= */
document.getElementById("viewToggle").onclick = () => {
  document.getElementById("patientView").classList.toggle("hidden");
  document.getElementById("caregiverView").classList.toggle("hidden");
};

/* =========================
   AI EXPLANATION MODAL
========================= */
document.getElementById("explainBtn").onclick = () => {
  document.getElementById("modal").classList.remove("hidden");
};

document.getElementById("closeModal").onclick = () => {
  document.getElementById("modal").classList.add("hidden");
};
