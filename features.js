// features.js
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const successMessage = document.getElementById("successMessage");

  if (email !== "") {
    successMessage.textContent = "Signup successful! Redirecting to your blog dashboard...";
    successMessage.style.color = "green";

    setTimeout(() => {
      window.location.href = "dashboard.html"; // redirect to dashboard
    }, 2000);
  } else {
    successMessage.textContent = "Please enter a valid email.";
    successMessage.style.color = "red";
  }
});

document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();

  if (email) {
    localStorage.setItem("bacyUserEmail", email);
    document.getElementById("successMessage").textContent = "Sign-up successful! Redirecting...";
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1500);
  } else {
    document.getElementById("successMessage").textContent = "Please enter a valid email.";
  }
});
