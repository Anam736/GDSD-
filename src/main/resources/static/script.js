document.addEventListener("DOMContentLoaded", () => {
    console.log("JavaScript loaded!");

    const form = document.getElementById("userForm");
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        await submitUser();
        fetchUsers();
    });

    const searchButton = document.getElementById("searchButton");
    searchButton.addEventListener("click", async () => {
        const query = document.getElementById("searchQuery").value.trim();
        if (query) {
            await searchUsers(query);
        } else {
            fetchUsers();
        }
    });
});

async function submitUser() {
    const username = document.getElementById("username").value;
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;

    const userData = {
        username: username,
        firstName: firstName,
        lastName: lastName
    };

    console.log("JSON-Daten:", JSON.stringify(userData));

    try {
        const response = await fetch("/api/users/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        if (response.ok) {
            const result = await response.json();
            const successMessage = document.getElementById("successMessage");
            successMessage.textContent = result.message;
            successMessage.style.display = "block";
            document.getElementById("errorMessage").style.display = "none";
        } else {
            const error = await response.json();
            const errorMessage = document.getElementById("errorMessage");
            errorMessage.textContent = error.error || "Error Adding User.";
            errorMessage.style.display = "block";
            document.getElementById("successMessage").style.display = "none";
        }
    } catch (err) {
        console.error("Network Error:", err);
    }
}

async function fetchUsers() {
    try {
        const response = await fetch("/api/users/all");
        if (!response.ok) {
            throw new Error("Error fetching users.");
        }
        const users = await response.json();
        populateTable(users);
    } catch (err) {
        console.error("Error fetching users:", err);
    }
}

async function searchUsers(query) {
    try {
        const response = await fetch(`/api/users/search?name=${encodeURIComponent(query)}`);
        if (!response.ok) {
            throw new Error("error getting users");
        }
        const users = await response.json();
        populateTable(users);
    } catch (err) {
        console.error("Error searching:", err);
    }
}

function populateTable(users) {
    const tableBody = document.querySelector("#userTable tbody");
    tableBody.innerHTML = "";

    users.forEach(user => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.username}</td>
            <td>${user.firstName}</td>
            <td>${user.lastName}</td>
        `;
        tableBody.appendChild(row);
    });
}
