function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// 🌙 Dark mode
document.getElementById("modeToggle").onclick = () => {
  document.body.classList.toggle("dark");
};

// 💰 EMI Calculator
function calculateEMI() {
  let p = document.getElementById("amount").value;
  let r = document.getElementById("rate").value / 12 / 100;
  let n = document.getElementById("time").value * 12;

  let emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  document.getElementById("emiResult").innerText =
    "Monthly EMI: ₹" + emi.toFixed(2);
}

// 🪙 Crypto Price
async function getCrypto() {
  let res = await fetch(
    "https://api.coindesk.com/v1/bpi/currentprice/BTC.json"
  );
  let data = await res.json();
  document.getElementById("cryptoPrice").innerText =
    "Bitcoin: $" + data.bpi.USD.rate;
}

// 📩 Form Validation
function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("All fields required!");
    return false;
  }
  alert("Message sent 🚀");
  return true;
}