const passwordInput = document.getElementById("passwordInput");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

passwordInput.addEventListener("input", () => {
  const val = passwordInput.value;
  let score = 0;

  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  if (val.length === 0) {
    strengthBar.style.width = "0%";
    strengthText.textContent = "Strength: Waiting for input...";
    strengthText.style.color = "#e2e8f0";
  } else if (score <= 1) {
    strengthBar.style.width = "25%";
    strengthBar.style.backgroundColor = "#ef4444";
    strengthText.textContent = "Strength: Weak (Add numbers, symbols & uppercase)";
    strengthText.style.color = "#ef4444";
  } else if (score === 2 || score === 3) {
    strengthBar.style.width = "65%";
    strengthBar.style.backgroundColor = "#f59e0b";
    strengthText.textContent = "Strength: Moderate (Getting better!)";
    strengthText.style.color = "#f59e0b";
  } else {
    strengthBar.style.width = "100%";
    strengthBar.style.backgroundColor = "#00f5d4";
    strengthText.textContent = "Strength: Strong (Well protected)";
    strengthText.style.color = "#00f5d4";
  }
});
