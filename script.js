// script.js
document.getElementById("loginForm").addEventListener("submit", function(e) {
  let valid = true;

  // Username check
  const uname = document.getElementById("uname");
  const unameError = document.getElementById("unameError");
  if (uname.value.trim() === "") {
    unameError.textContent = "Username is required.";
    unameError.style.display = "block";
    uname.classList.add("error-border");
    valid = false;
  } else {
    unameError.style.display = "none";
    uname.classList.remove("error-border");
  }

  // Password check
  const psw = document.getElementById("psw");
  const pswError = document.getElementById("pswError");
  if (psw.value.trim() === "") {
    pswError.textContent = "Password is required.";
    pswError.style.display = "block";
    psw.classList.add("error-border");
    valid = false;
  } else if (psw.value.length < 8) {
    pswError.textContent = "Password must be at least 8 characters.";
    pswError.style.display = "block";
    psw.classList.add("error-border");
    valid = false;
  } else {
    pswError.style.display = "none";
    psw.classList.remove("error-border");
  }

  if (!valid) {
    e.preventDefault();
  }

});

document.querySelectorAll(".input-group input").forEach(input => {
  input.setAttribute("placeholder", " ");
});
