const API_BASE_URL = "https://me-api-backend.onrender.com";


// Load data when page loads
document.addEventListener("DOMContentLoaded", () => {
    loadProfile();
    loadProjects();
});

// Fetch profile from backend
function loadProfile() {
    fetch(`${API_BASE_URL}/profile`)
        .then(res => res.json())
        .then(profile => {
            document.getElementById("name").innerText = profile.name;
            document.getElementById("email").innerText = profile.email;
            document.getElementById("education").innerText = profile.education;
        })
        .catch(err => console.error("Error loading profile", err));
}

// Fetch all projects
function loadProjects() {
    fetch(`${API_BASE_URL}/projects`)
        .then(res => res.json())
        .then(projects => displayProjects(projects))
        .catch(err => console.error("Error loading projects", err));
}

// Search projects by skill
function searchProjects() {
    const skill = document.getElementById("skillInput").value;

    fetch(`${API_BASE_URL}/projects?skill=${skill}`)
        .then(res => res.json())
        .then(projects => displayProjects(projects))
        .catch(err => console.error("Search error", err));
}

// Display projects
function displayProjects(projects) {
    const list = document.getElementById("projectsList");
    list.innerHTML = "";

    if (projects.length === 0) {
        list.innerHTML = "<li>No projects found</li>";
        return;
    }

    projects.forEach(project => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${project.title}</strong>: ${project.description}`;
        list.appendChild(li);
    });
}
function globalSearch() {
    const query = document.getElementById("skillInput").value;

    fetch(`${API_BASE_URL}/search?q=${query}`)
        .then(res => res.json())
        .then(data => {
            displayProjects(data.projects);
        })
        .catch(err => console.error(err));
}
