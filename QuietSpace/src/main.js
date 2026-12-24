// QuietSpace - simple JavaScript functions
// This project uses localStorage for demo data only.

const getData = (key) => {
    const data = localStorage.getItem(key);
    if (data) {
        return JSON.parse(data);
    }
    return [];
};

const saveData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

// SIGN UP
const registerUser = (username, displayName, password) => {
    let users = getData("users");
    let found = users.find(user => user.username == username);

    if (username == "" || displayName == "" || password == "") {
        alert("Please complete all fields.");
        return;
    }

    if (found) {
        alert("Username is already taken.");
        return;
    }

    const newUser = {
        username: username,
        displayName: displayName,
        password: password
    };

    users.push(newUser);
    saveData("users", users);
    localStorage.setItem("currentUser", username);
    alert("Registration successful!");
    document.location.href = "feed.html";
};

// LOGIN
const loginUser = (username, password) => {
    let users = getData("users");
    let found = users.find(user => user.username == username && user.password == password);

    if (found) {
        localStorage.setItem("currentUser", username);
        alert("Login successful!");
        document.location.href = "feed.html";
    } else {
        alert("Wrong username or password.");
    }
};

// LOGOUT
const logoutUser = () => {
    localStorage.removeItem("currentUser");
    document.location.href = "../index.html";
};

// CHECK LOGIN
const checkLogin = () => {
    let username = localStorage.getItem("currentUser");
    if (username == null) {
        alert("Please login first.");
        document.location.href = "login.html";
    }
};

// CREATE POST
const addPost = () => {
    let text = document.getElementById("post-text").value;
    let username = localStorage.getItem("currentUser");

    if (username == null) {
        alert("Please login first.");
        document.location.href = "login.html";
        return;
    }

    if (text.trim() == "") {
        alert("Please write something.");
        return;
    }

    let users = getData("users");
    let currentUser = users.find(user => user.username == username);
    let posts = getData("posts");

    const newPost = {
        name: currentUser ? currentUser.displayName : username,
        username: username,
        text: text,
        date: new Date().toLocaleString()
    };

    posts.push(newPost);
    saveData("posts", posts);
    document.getElementById("post-text").value = "";
    showPosts();
};

// DISPLAY POSTS
const showPosts = () => {
    let postList = document.getElementById("post-list");
    if (postList == null) return;

    let posts = getData("posts");
    postList.innerHTML = "";

    for (let i = posts.length - 1; i >= 0; i--) {
        let postBox = document.createElement("div");
        postBox.className = "post";

        let name = document.createElement("h3");
        name.textContent = posts[i].name;

        let message = document.createElement("p");
        message.textContent = posts[i].text;

        let date = document.createElement("small");
        date.textContent = posts[i].date;

        postBox.appendChild(name);
        postBox.appendChild(message);
        postBox.appendChild(date);
        postList.appendChild(postBox);
    }
};

// SHOW PROFILE
const showProfile = () => {
    let username = localStorage.getItem("currentUser");
    let users = getData("users");
    let currentUser = users.find(user => user.username == username);

    if (currentUser && document.getElementById("profile-name")) {
        document.getElementById("profile-name").textContent = currentUser.displayName;
        document.getElementById("profile-username").textContent = "@" + currentUser.username;
        document.getElementById("profile-initial").textContent = currentUser.displayName.charAt(0).toUpperCase();
        document.getElementById("edit-name").value = currentUser.displayName;
    }
};

// UPDATE PROFILE
const updateProfile = (newName) => {
    let username = localStorage.getItem("currentUser");
    let users = getData("users");
    let currentUser = users.find(user => user.username == username);

    if (newName.trim() == "" || currentUser == null) {
        alert("Please enter a display name.");
        return;
    }

    currentUser.displayName = newName;
    saveData("users", users);
    showProfile();
    alert("Profile updated!");
};

// RUN PAGE FUNCTIONS
if (document.getElementById("post-list")) {
    checkLogin();
    showPosts();
}

if (document.getElementById("profile-name")) {
    checkLogin();
    showProfile();
}
