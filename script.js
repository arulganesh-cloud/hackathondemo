function analyze() {

  const msg = document.getElementById("message").value.toLowerCase();
  const age = parseInt(document.getElementById("age").value || 0);
  const risk = document.getElementById("risk").value;

  let score = 0;
  let signals = [];
  let suspicious = false;

  // Severity detection
  if (msg.includes("breathe") || msg.includes("chest")) {
    score += 40;
    signals.push("Medical Emergency");
  }

  if (msg.includes("water") || msg.includes("flood")) {
    score += 25;
    signals.push("Flood Risk");
  }

  if (msg.length < 15) {
    score += 10;
    signals.push("Panic Text");
  }

  // Vulnerable boost
  if (age >= 60) {
    score += 20;
    signals.push("Elderly");
  }

  // Location risk
  if (risk === "high") score += 15;
  if (risk === "medium") score += 8;

  // Fake / suspicious detection
  if (msg.split(" ").length < 3 || msg.includes("help help")) {
    suspicious = true;
  }

  // Classification
  let level = "MEDIUM";
  let cssClass = "medium";
  let resource = "Volunteer Team";

  if (score >= 85) {
    level = "CRITICAL";
    cssClass = "critical";
    resource = "Ambulance + Medical Team";
  } else if (score >= 60) {
    level = "HIGH";
    cssClass = "high";
    resource = "Medical Support Unit";
  }

  // Output
  const result = document.getElementById("result");
  result.className = `result ${cssClass}`;
  result.innerHTML = `
    <h3>🧠 AI Analysis</h3>
    <p><b>Priority Score:</b> ${score}</p>
    <p><b>Severity Level:</b> ${level}</p>
    <p><b>Detected Signals:</b> ${signals.join(", ")}</p>
    <p><b>Recommended Resource:</b> ${resource}</p>
    <p><b>Status:</b> ${suspicious ? "⚠️ Needs Human Verification" : "✅ Valid Request"}</p>
  `;
  result.classList.remove("hidden");
}
// 🎙 Voice Input
function startVoice() {
  if (!('webkitSpeechRecognition' in window)) {
    alert("Voice not supported");
    return;
  }
  const rec = new webkitSpeechRecognition();
  rec.lang = "en-IN";
  document.getElementById("voiceStatus").innerText = "Listening...";
  rec.start();

  rec.onresult = e => {
    document.getElementById("message").value = e.results[0][0].transcript;
    document.getElementById("voiceStatus").innerText = "Voice captured";
  };
}

// 🧠 Analysis
function analyze() {
  const msg = document.getElementById("message").value.toLowerCase();
  const age = parseInt(document.getElementById("age").value || 0);
  const risk = document.getElementById("risk").value;

  let score = 0;
  let signals = [];

  if (msg.includes("breathe") || msg.includes("chest")) {
    score += 40; signals.push("Medical");
  }
  if (msg.includes("water") || msg.includes("flood")) {
    score += 25; signals.push("Flood");
  }
  if (msg.length < 15) {
    score += 10; signals.push("Panic");
  }
  if (age >= 60) {
    score += 20; signals.push("Elderly");
  }
  if (risk === "high") score += 15;
  if (risk === "medium") score += 8;

  let level = "MEDIUM";
  let resource = "Volunteer Team";
  let barColor = "green";

  if (score >= 85) {
    level = "CRITICAL";
    resource = "Ambulance + Medical Team";
    barColor = "red";
  } else if (score >= 60) {
    level = "HIGH";
    resource = "Medical Support Unit";
    barColor = "orange";
  }

  document.getElementById("result").classList.remove("hidden");
  document.getElementById("barFill").style.width = score + "%";
  document.getElementById("barFill").style.background = barColor;

  document.getElementById("scoreText").innerText = `Priority Score: ${score}`;
  document.getElementById("severity").innerText = `Severity: ${level}`;
  document.getElementById("signals").innerText = `Signals: ${signals.join(", ")}`;
  document.getElementById("resource").innerText = `Recommended Resource: ${resource}`;
  document.getElementById("status").innerText =
    score < 30 ? "⚠️ Needs Human Verification" : "✅ Valid Request";
}
let userLocation = null;

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        userLocation = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude
        };
        document.getElementById("locationText").innerText =
          `Location captured: ${userLocation.lat.toFixed(4)}, ${userLocation.lon.toFixed(4)}`;
      },
      () => alert("Location access denied")
    );
  } else {
    alert("Geolocation not supported");
  }
}
// Show camera only for CRITICAL cases
if (level === "CRITICAL") {
  document.getElementById("cameraBox").classList.remove("hidden");
} else {
  document.getElementById("cameraBox").classList.add("hidden");
}

function startCamera() {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      document.getElementById("video").srcObject = stream;
    })
    .catch(() => alert("Camera access denied"));
}


