let isRegistering = false;

function toggleAuth() {
  isRegistering = !isRegistering;
  document.getElementById("auth-title").textContent = isRegistering ? "📝 Register" : "🔐 Login";
  document.getElementById("auth-btn").textContent = isRegistering ? "Register" : "Login";
  document.getElementById("switch-msg").innerHTML = isRegistering
    ? `Already have an account? <a href="#" onclick="toggleAuth()">Login</a>`
    : `Don't have an account? <a href="#" onclick="toggleAuth()">Register</a>`;
}

function handleAuth() {
  const username = document.getElementById("auth-username").value.trim();
  const password = document.getElementById("auth-password").value.trim();
  if (!username || !password) {
    alert("Please fill in all fields.");
    return;
  }

  if (isRegistering) {
    localStorage.setItem("iot-user", JSON.stringify({ username, password }));
    alert("Registered successfully! Please log in.");
    toggleAuth();
  } else {
    const user = JSON.parse(localStorage.getItem("iot-user"));
    if (!user || user.username !== username || user.password !== password) {
      alert("Invalid username or password.");
      return;
    }
    localStorage.setItem("iot-auth", "true");
    showDashboard();
  }
}

function showDashboard() {
  document.getElementById("auth-section").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
  showModule("module1");
}

function logout() {
  localStorage.removeItem("iot-auth");
  location.reload();
}

window.addEventListener("load", () => {
  if (localStorage.getItem("iot-auth") === "true") {
    showDashboard();
  }
});

// MODULE TOGGLE
function showModule(moduleId) {
  document.getElementById("module1").classList.add("hidden");
  document.getElementById("module2").classList.add("hidden");
  document.getElementById(moduleId).classList.remove("hidden");
}

// MODULE 1
function simulateConstraints() {
  const data = document.getElementById("sensorData").value.trim();
  if (!data) {
    alert("Enter sensor data.");
    return;
  }
  const memory = Math.floor(Math.random() * 10) + 30;
  const power = Math.floor(Math.random() * 20) + 80;
  const time = (Math.random() * 2).toFixed(2);
  document.getElementById("mod1_memory").textContent = memory;
  document.getElementById("mod1_power").textContent = power;
  document.getElementById("mod1_time").textContent = time;
}

// MODULE 2
function encryptData() {
  const data = document.getElementById("data").value.trim();
  const algo = document.getElementById("algo").value;
  if (!data) {
    alert("Enter data to encrypt.");
    return;
  }
  const start = performance.now();
  const salt = algo === "chacha20" ? "CC20" : "ASCN";
  const encrypted = btoa(`${salt}:${data}`);
  const end = performance.now();
  const execTime = (end - start).toFixed(2);
  const memory = algo === "chacha20" ? 42 : 36;
  const power = algo === "chacha20" ? 115 : 90;
  document.getElementById("output").textContent = encrypted.slice(0, 48) + "...";
  document.getElementById("time").textContent = execTime;
  document.getElementById("memory").textContent = memory;
  document.getElementById("power").textContent = power;
}
