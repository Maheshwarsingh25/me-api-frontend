const API_BASE_URL = "https://me-api-backend-0e8i.onrender.com";

// Load profile on page load
document.addEventListener("DOMContentLoaded", () => {
    loadProfile();
});

// Fetch profile
async function loadProfile() {
    try {
        const res = await fetch(`${API_BASE_URL}/profile`);
        const profile = await res.json();

        document.getElementById("name").innerText = profile.name;
        document.getElementById("email").innerText = profile.email;
        document.getElementById("education").innerText = profile.education;
    } catch (err) {
        console.error("Error loading profile", err);
    }
}

// SEARCH (this matches your HTML button)
async function runSearch() {
    const q = document.getElementById("searchInput").value;

    try {
        const res = await fetch(`${API_BASE_URL}/search?q=${q}`);
        const data = await res.json();

        const div = document.getElementById("searchResults");
        div.innerHTML = "";

        if (data.skills && data.skills.length > 0) {
            div.innerHTML += "<h3>Skills</h3><ul>" +
                data.skills.map(s => `<li>${s.name}</li>`).join("")+
                "</ul>";
        }

        if (data.projects && data.projects.length > 0) {
            div.innerHTML += "<h3>Projects</h3><ul>" +
                data.projects.map(p => `<li><strong>${p.title}</strong>: ${p.description}</li>`).join("") +
                "</ul>";
        }

        if ((!data.skills || data.skills.length === 0) &&
            (!data.projects || data.projects.length === 0)) {
            div.innerHTML = "<p>No results found</p>";
        }

    } catch (err) {
        console.error("Search error", err);
    }
}
