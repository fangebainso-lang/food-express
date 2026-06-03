document.addEventListener("DOMContentLoaded", function() {
  const registerBtn = document.getElementById("registerBtn");
  if (!registerBtn) return;
  registerBtn.addEventListener("click", async () => {
    const name = document.getElementById("name").value.trim(), email = document.getElementById("email").value.trim(), password = document.getElementById("password").value.trim(), message = document.getElementById("message");
    message.className = "alert d-none";
    if (!name || !email || !password) { message.className = "alert alert-danger"; message.textContent = "Please fill in all fields."; return; }
    if (password.length < 6) { message.className = "alert alert-danger"; message.textContent = "Password must be at least 6 characters."; return; }
    try {
      registerBtn.textContent = "Creating account..."; registerBtn.disabled = true;
      const res = await fetch("http://localhost:5000/api/auth/register", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ name, email, password }) });
      const data = await res.json();
      if (res.ok) { localStorage.setItem("token", data.token); localStorage.setItem("user", JSON.stringify(data.user)); message.className = "alert alert-success"; message.textContent = "Account created! Redirecting..."; setTimeout(() => { window.location.href = "index.html"; }, 1500); }
      else { message.className = "alert alert-danger"; message.textContent = data.message || "Registration failed."; registerBtn.textContent = "Register"; registerBtn.disabled = false; }
    } catch { message.className = "alert alert-danger"; message.textContent = "Cannot connect to server!"; registerBtn.textContent = "Register"; registerBtn.disabled = false; }
  });
});
