const input = document.getElementById("password");
const result = document.getElementById("result");
input.addEventListener("input", () => {
  const val = input.value;
  let score = 0;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;
  if (!val) {
    result.textContent = "Waiting for input...";
    result.className = "strength";
  } else if (score <= 1) {
    result.textContent = "Weak password";
    result.className = "strength weak";
  } else if (score <= 3) {
    result.textContent = "Medium strength";
    result.className = "strength medium";
  } else {
    result.textContent = "Strong password";
    result.className = "strength strong";
  }
});
