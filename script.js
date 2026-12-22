const passInp = document.getElementById("passInp");
const eyeBtn = document.querySelector(".fa-eye");
const scoreText = document.querySelector(".score");
const strText = document.querySelector(".strText");

// Show Hide Password toggle

eyeBtn.addEventListener("click", () => {
  if (passInp.type == "password") {
    passInp.type = "text";
    eyeBtn.classList.remove("fa-eye");
    eyeBtn.classList.add("fa-eye-slash");
  } else {
    passInp.type = "password";
    eyeBtn.classList.remove("fa-eye-slash");
    eyeBtn.classList.add("fa-eye");
  }
});

// Strenght Score
let metarSor = [
  {
    meterNum: "20",
    strText: "very weak",
    clr: "#ef4444",
  },
  {
    meterNum: "40",
    strText: "Weak",
    clr: "#f97316",
  },
  {
    meterNum: "60",
    strText: "Fair",
    clr: "#eab308",
  },
  {
    meterNum: "80",
    strText: "Good",
    clr: "#84cc16",
  },
  {
    meterNum: "100",
    strText: "Strong",
    clr: "#22c55e",
  },
];

let aToz, AtoZ, num, sym, max;

passInp.addEventListener("input", () => {
  let inpValue = passInp.value;

  // Lowercase Check
  if (/[a-z]/.test(inpValue)) {
    document.querySelector(".lowerChar i").classList.add("ok");
    document.querySelector(".lowerChar p").classList.add("ok");
    aToz = true;
  } else {
    document.querySelector(".lowerChar i").classList.remove("ok");
    document.querySelector(".lowerChar p").classList.remove("ok");
    aToz = false;
  }

  // Uppercase Check
  if (/[A-Z]/.test(inpValue)) {
    document.querySelector(".upperChar i").classList.add("ok");
    document.querySelector(".upperChar p").classList.add("ok");
    AtoZ = true;
  } else {
    document.querySelector(".upperChar i").classList.remove("ok");
    document.querySelector(".upperChar p").classList.remove("ok");
    AtoZ = false;
  }

  // Number Check
  if (/[0-9]/.test(inpValue)) {
    document.querySelector(".numChar i").classList.add("ok");
    document.querySelector(".numChar p").classList.add("ok");
    num = true;
  } else {
    document.querySelector(".numChar i").classList.remove("ok");
    document.querySelector(".numChar p").classList.remove("ok");
    num = false;
  }

  // Length Check
  if (inpValue.length >= 12) {
    document.querySelector(".maxChar i").classList.add("ok");
    document.querySelector(".maxChar p").classList.add("ok");
    max = true;
  } else {
    document.querySelector(".maxChar i").classList.remove("ok");
    document.querySelector(".maxChar p").classList.remove("ok");
    max = false;
  }

  // symbelChar Check
  if (/[!@#$%&]/.test(inpValue)) {
    document.querySelector(".symbelChar i").classList.add("ok");
    document.querySelector(".symbelChar p").classList.add("ok");
    sym = true;
  } else {
    document.querySelector(".symbelChar i").classList.remove("ok");
    document.querySelector(".symbelChar p").classList.remove("ok");
    sym = false;
  }

  
  // Calculate Score
  let total = 0;

  if (aToz) total++;
  if (AtoZ) total++;
  if (num) total++;
  if (max) total++;
  if (sym) total++;

  let score = total * 20;

  // update Strength Meter
  let index = Math.max(0, Math.ceil(score / 20) - 1);

  let current = metarSor[index];

  document.documentElement.style.setProperty("--p", score + "%");
  document.documentElement.style.setProperty("--c", current.clr);

  // Update Text
  scoreText.innerText = score + "%";
  strText.innerText = current.strText;

});
