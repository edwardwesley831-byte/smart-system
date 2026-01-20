// Simple demo login system (for testing only)
const users = {
  "12345": { password: "student123", grades: { Math: "A", English: "B+", Science: "A-" } },
  "67890": { password: "password", grades: { Math: "B", English: "A", History: "A+" } }
};

function loginUser(event) {
  event.preventDefault();
  const id = document.getElementById("studentID").value;
  const pass = document.getElementById("password").value;
  const message = document.getElementById("loginMessage");

  if (users[id] && users[id].password === pass) {
    localStorage.setItem("loggedInUser", id);
    window.location.href = "dashboard.html";
  } else {
    message.textContent = "Invalid ID or password.";
    message.style.color = "red";
  }
}

window.onload = () => {
  const path = window.location.pathname;
  if (path.includes("dashboard.html")) {
    const id = localStorage.getItem("loggedInUser");
    if (!id || !users[id]) {
      window.location.href = "login.html";
      return;
    }
    const gradesTable = document.getElementById("gradesTable");
    const grades = users[id].grades;
    for (const subject in grades) {
      const row = document.createElement("tr");
      row.innerHTML = `<td>${subject}</td><td>${grades[subject]}</td>`;
      gradesTable.appendChild(row);
    }
  }
};