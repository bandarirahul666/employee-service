const API_URL = "http://localhost:8081/employees";

function register() {

    const username =
        document.getElementById("registerUsername").value;

    const email =
        document.getElementById("registerEmail").value;

    const password =
        document.getElementById("registerPassword").value;

    localStorage.setItem("username", username);

    localStorage.setItem("email", email);

    localStorage.setItem("password", password);

    alert("Registration Successful");

    window.location.href = "index.html";
}

function login() {

    const username =
        document.getElementById("loginUsername").value;

    const password =
        document.getElementById("loginPassword").value;

    const storedUsername =
        localStorage.getItem("username");

    const storedPassword =
        localStorage.getItem("password");

    if(username === storedUsername &&
       password === storedPassword) {

        alert("Login Successful");

        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Credentials");
    }
}

async function resetPassword() {

    const email =
        document.getElementById("resetEmail").value;

    const response = await fetch("http://localhost:8080/forgot-password", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: email })
    });

    if(response.ok) {
        alert("Password reset email sent");

    } else {
        const error = await response.text();
        alert("Failed to send email: " + error);
    }
}

function logout() {

    window.location.href = "index.html";
}

async function fetchEmployees() {
    const tableBody = document.getElementById("employeeTableBody");
    if (!tableBody) {
        return;
    }

    const response = await fetch(API_URL);
    if (!response.ok) {
        console.error("Failed to fetch employees", response.status);
        return;
    }

    const employees = await response.json();
    tableBody.innerHTML = "";

    employees.forEach(employee => {
        tableBody.innerHTML += `
            <tr>
                <td>${employee.id}</td>
                <td>${employee.name}</td>
                <td>${employee.email}</td>
                <td>${employee.department}</td>
                <td>${employee.salary}</td>
                <td>
                    <button class="delete-btn" onclick="deleteEmployee(${employee.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

async function addEmployee() {
    const employee = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        salary: document.getElementById("salary").value
    };

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    });

    if (!response.ok) {
        console.error("Failed to add employee", response.status);
        return;
    }

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("department").value = "";
    document.getElementById("salary").value = "";

    fetchEmployees();
}

async function deleteEmployee(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        console.error("Failed to delete employee", response.status);
        return;
    }

    fetchEmployees();
}

fetchEmployees();
