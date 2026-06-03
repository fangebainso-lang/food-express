document.addEventListener("DOMContentLoaded", function() {
  const loginBtn = document.getElementById("loginBtn");
  if (!loginBtn) return;
  loginBtn.addEventListener("click", async () => {
    const email = document.getElementById("email").value.trim(), password = document.getElementById("password").value.trim(), message = document.getElementById("message");
    message.className = "alert d-none";
    if (!email || !password) { message.className = "alert alert-danger"; message.textContent = "Please fill in all fields."; return; }
    try {
      loginBtn.textContent = "Logging in..."; loginBtn.disabled = true;
      const res = await fetch("http://localhost:5000/api/auth/login", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ email, password }) });
      const data = await res.json();
      if (res.ok) { localStorage.setItem("token", data.token); localStorage.setItem("user", JSON.stringify(data.user)); message.className = "alert alert-success"; message.textContent = "Welcome back, " + data.user.name + "! Redirecting..."; setTimeout(() => { window.location.href = "index.html"; }, 1500); }
      else { message.className = "alert alert-danger"; message.textContent = data.message || "Login failed."; loginBtn.textContent = "Login"; loginBtn.disabled = false; }
    } catch { message.className = "alert alert-danger"; message.textContent = "Cannot connect to server!"; loginBtn.textContent = "Login"; loginBtn.disabled = false; }
  });
});
