let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

function loadPage(page) {
  fetch(`pages/${page}.html`)
    .then(res => res.text())
    .then(html => {
      document.getElementById("content").innerHTML = html;

      if (page === "dashboard" && currentUser) {
        userName.textContent = currentUser.name;
      }

      if (page === "history") loadHistory();
    });
}

function hash(p) {
  return btoa(p);
}

function register() {
  users.push({
    name: regName.value,
    email: regEmail.value,
    phone: regPhone.value,
    password: hash(regPassword.value),
    tickets: []
  });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful");
  loadPage("login");
}

function login() {
  const u = users.find(
    x => x.email === loginEmail.value &&
         x.password === hash(loginPassword.value)
  );
  if (!u) return alert("Invalid credentials");

  currentUser = u;
  localStorage.setItem("currentUser", JSON.stringify(u));
  document.getElementById("nav").style.display = "block";
  loadPage("dashboard");
}

function logout() {
  localStorage.removeItem("currentUser");
  document.getElementById("nav").style.display = "none";
  loadPage("login");
}

function calculateCost() {
  let base = mode.value === "Train" ? 150 : 100;
  cost.innerText = base * seats.value;
}

function confirmBooking() {
  currentUser.tickets.push({
    mode: mode.value,
    from: from.value,
    to: to.value,
    date: date.value,
    seats: seats.value,
    cost: cost.innerText,
    payment: payment.value,
    aadhaar: "XXXX-XXXX-" + aadhaar.value.slice(-4)
  });

  users = users.map(u => u.email === currentUser.email ? currentUser : u);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  alert("Ticket booked successfully");
  loadPage("history");
}

function loadHistory() {
  ticketList.innerHTML = "";
  currentUser.tickets.forEach(t => {
    ticketList.innerHTML += `
      <div class="ticket">
        <b>${t.mode}</b><br>
        ${t.from} → ${t.to}<br>
        Date: ${t.date}<br>
        Seats: ${t.seats}<br>
        Cost: ₹${t.cost}<br>
        Aadhaar: ${t.aadhaar}
      </div>`;
  });
}
