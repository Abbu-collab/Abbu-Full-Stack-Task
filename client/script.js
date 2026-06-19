let users = JSON.parse(localStorage.getItem("users")) || [
  {fullName: "abbu", email: "abbu@gmail.com", mobile: "9100512270", password: "123456"},
  {fullName: "pavan", email: "pavan@gmail.com", mobile: "9876543210", password: "12345678"}
];
let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser")) || null;

function saveData() {
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
}

function registerUser() {
  let fullName = document.getElementById("fullName").value;
  let email = document.getElementById("email").value.toLowerCase();
  let mobile = document.getElementById("mobile").value;
  let password = document.getElementById("password").value;

  if (!fullName || !email || !mobile || !password) 
    return alert("All fields required!");

  if (!email.includes("@")) 
    return alert("Invalid email!");

  if (mobile.length < 10) 
    return alert("Mobile must be 10+ digits!");

  if (password.length < 6) 
    return alert("Password must be 6+ characters!");
  
  if (users.some(u => u.email.toLowerCase() == email)) 
    return alert("Email already registered!");

  users.push({fullName, email, mobile, password});
  saveData();
  alert("Registration successful!");
  window.location.href = "index.html";
}

function loginUser() {
  let email = document.getElementById("loginEmail").value.toLowerCase();
  let password = document.getElementById("loginPassword").value;

  if (!email || !password) 
    return alert("Email and password required!");

  let user = users.find(u => u.email.toLowerCase() == email && u.password == password);

  if (!user) 
    return alert("Invalid email or password!");

  loggedInUser = user;
  saveData();
  alert("Login successful!");
  window.location.href = "home.html";
}

function logout() {
  loggedInUser = null;
  saveData();
  window.location.href = "index.html";
}
