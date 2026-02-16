/* ================= GLOBAL ================= */

let isLogin = true;
let token = localStorage.getItem("token");

/* ================= AUTO LOGIN ================= */

window.onload = function () {
  if (token) {
    openCRM();
  }
};

/* ================= TOGGLE LOGIN / REGISTER ================= */

function toggleAuth() {
  isLogin = !isLogin;

  formTitle.innerText = isLogin ? "Login" : "Create Account";
  nameField.style.display = isLogin ? "none" : "block";
  document.querySelector(".login-box button").innerText =
    isLogin ? "Login" : "Create Account";

  toggleText.innerHTML = isLogin
    ? `Don't have account? <a href="#" onclick="toggleAuth()">Create Account</a>`
    : `Already have account? <a href="#" onclick="toggleAuth()">Login</a>`;
}

/* ================= LOGIN / REGISTER ================= */

async function handleAuth() {
  const name = nameField.value;
  const email = emailField.value;
  const password = passwordField.value;

  try {
    if (isLogin) {
      // LOGIN
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        token = data.token;
        openCRM();
      } else {
        alert(data.message);
      }

    } else {
      // REGISTER
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Account Created! Please Login.");
        toggleAuth();
      } else {
        alert(data.message);
      }
    }

  } catch (error) {
    alert("Server Error. Check Backend.");
  }
}

/* ================= OPEN CRM ================= */

function openCRM() {
  loginPage.style.display = "none";
  crmSystem.style.display = "block";
}

/* ================= LOGOUT ================= */

function logout() {
  localStorage.removeItem("token");
  location.reload();
}

/* ================= NAVIGATION ================= */

function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  if (id === "leadList") loadLeads();
  if (id === "dashboard") loadDashboard();
}

/* ================= ADD LEAD ================= */

async function addLead() {

  if (!token) {
    alert("Session expired. Please login again.");
    return;
  }

  const lead = {
    name: leadName.value,
    email: leadEmail.value,
    source: leadSource.value,
    status: leadStatus.value
  };

  try {
    const response = await fetch("http://localhost:5000/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify(lead)
    });

    const data = await response.json();

    if (response.ok) {
      alert("Lead Saved Successfully!");
      showPage("leadList");   // auto refresh list
    } else {
      alert(data.message);
    }

  } catch (error) {
    alert("Error saving lead");
  }
}

/* ================= LOAD LEAD LIST ================= */

async function loadLeads() {

  if (!token) return;

  try {
    const response = await fetch("http://localhost:5000/api/leads", {
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    const leads = await response.json();

    leadTable.innerHTML = "";

    leads.forEach(l => {
      leadTable.innerHTML += `
        <tr>
          <td>${l.name}</td>
          <td>${l.email}</td>
          <td>${l.source}</td>
          <td>${l.status}</td>
        </tr>
      `;
    });

  } catch (error) {
    alert("Error loading leads");
  }
}

/* ================= DASHBOARD CALCULATION ================= */

async function loadDashboard() {

  if (!token) return;

  try {
    const response = await fetch("http://localhost:5000/api/leads", {
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    const leads = await response.json();

    const total = leads.length;
    const newCount = leads.filter(l => l.status === "New").length;
    const contacted = leads.filter(l => l.status === "Contacted").length;
    const converted = leads.filter(l => l.status === "Converted").length;
    const pending = total - converted;

    totalCard.innerText = "Total: " + total;
    newCard.innerText = "New: " + newCount;
    contactedCard.innerText = "Contacted: " + contacted;
    convertedCard.innerText = "Converted: " + converted;

  } catch (error) {
    alert("Dashboard load error");
  }
}
