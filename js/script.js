function goToResponders() {
  window.location.href = "responders.html";
}

function selectResponder(name, distance) {
  localStorage.setItem("responder", JSON.stringify({name, distance}));
}

function goToTracking() {
  window.location.href = "tracking.html";
}

window.onload = function () {
  let data = JSON.parse(localStorage.getItem("responder"));

  if (data) {
    document.getElementById("responderName").innerText = data.name;
    document.getElementById("distance").innerText = data.distance;

    startTimer();
  }
};

function startTimer() {
  let time = 3;
  let el = document.getElementById("timer");

  setInterval(() => {
    if (time > 0) {
      time--;
      el.innerText = time;
    }
  }, 60000);
}

function endSession() {
  window.location.href = "dashboard.html";
}

function goToDashboard() {
  window.location.href = "dashboard.html";
}

function showLogin() {
  document.getElementById("loginForm").classList.add("active");
  document.getElementById("signupForm").classList.remove("active");
}

function showSignup() {
  document.getElementById("signupForm").classList.add("active");
  document.getElementById("loginForm").classList.remove("active");
}

// 🔁 NAVIGATION WITH FADE
function navigate(page) {
  document.body.style.opacity = 0;
  setTimeout(() => {
    window.location.href = page;
  }, 200);
}

// ROUTES
function goToDashboard() {
  navigate("dashboard.html");
}

function goToResponders() {
  navigate("responders.html");
}

function goToTracking() {
  navigate("tracking.html");
}

// 🎯 SELECT RESPONDER (VISUAL + DATA)
function selectResponder(name, distance, el) {
  document.querySelectorAll(".responder").forEach(r => r.classList.remove("selected"));
  el.classList.add("selected");

  localStorage.setItem("responder", JSON.stringify({ name, distance }));
}

// 📦 LOAD DATA
window.onload = function () {
  let data = JSON.parse(localStorage.getItem("responder"));

  if (data && document.getElementById("responderName")) {
    document.getElementById("responderName").innerText = data.name;
    document.getElementById("distance").innerText = data.distance;
    startTimer();
  }
};

// ⏳ SMOOTH COUNTDOWN
function startTimer() {
  let time = 3;
  let el = document.getElementById("timer");

  setInterval(() => {
    if (time > 0) {
      time--;
      el.style.transform = "scale(1.3)";
      setTimeout(() => {
        el.innerText = time;
        el.style.transform = "scale(1)";
      }, 150);
    }
  }, 60000);
}

// 📞 FAKE CALL FEEDBACK
document.addEventListener("click", function(e){
  if(e.target.classList.contains("call-btn")){
    e.target.innerText = "Calling...";
    setTimeout(() => {
      e.target.innerText = "Connected ✅";
    }, 2000);
  }
});

// ❌ END SESSION
function endSession() {
  navigate("dashboard.html");
}

// 🔄 LOGIN SWITCH
function showLogin() {
  document.getElementById("loginForm").classList.add("active");
  document.getElementById("signupForm").classList.remove("active");
}

function showSignup() {
  document.getElementById("signupForm").classList.add("active");
  document.getElementById("loginForm").classList.remove("active");
}

// ⭐ RATING SYSTEM
function rate(num) {
  let stars = document.querySelectorAll(".stars span");

  stars.forEach((s, i) => {
    if (i < num) {
      s.classList.add("active");
    } else {
      s.classList.remove("active");
    }
  });
}

// LOAD RESPONDER INFO
window.addEventListener("load", () => {
  let data = JSON.parse(localStorage.getItem("responder"));

  if (data && document.getElementById("responderName")) {
    document.getElementById("responderName").innerText = data.name;
    document.getElementById("distance").innerText = data.distance;
  }
});

// HOME
function goHome() {
  navigate("dashboard.html");
}