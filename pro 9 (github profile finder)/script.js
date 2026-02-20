function getProfile() {
    const username = document.getElementById("username").value;
    const profileDiv = document.getElementById("profile");

    if (username === "") {
        profileDiv.innerHTML = "<p>Please enter a username</p>";
        return;
    }

    fetch(`https://api.github.com/users/${username}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("User not found");
            }
            return response.json();
        })
        .then(data => {
            profileDiv.innerHTML = `
                <div class="profile-card">
                    <img src="${data.avatar_url}">
                    <h2>${data.name || data.login}</h2>
                    <p>${data.bio || "No bio available"}</p>
                    <p>Repos: ${data.public_repos}</p>
                    <p>Followers: ${data.followers}</p>
                    <p>Following: ${data.following}</p>
                    <a href="${data.html_url}" target="_blank">View Profile</a>
                </div>
            `;
        })
        .catch(error => {
            profileDiv.innerHTML = "<p>User not found ❌</p>";
        });
}
