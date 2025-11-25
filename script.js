window.onload = () => {
  setFinanceBackground();
  document.getElementById("btn").addEventListener("click", calculateEMI);
};

function setFinanceBackground() {
  const financeImages = [
    'https://source.unsplash.com/1600x900/?finance,money',
    'https://source.unsplash.com/1600x900/?stock,market',
    'https://source.unsplash.com/1600x900/?business,finance',
    'https://source.unsplash.com/1600x900/?banking',
    'https://source.unsplash.com/1600x900/?investment',
  ];

  const randomIndex = Math.floor(Math.random() * financeImages.length);
  document.body.style.backgroundImage = `url(${financeImages[randomIndex]})`;
}

function calculateEMI() {
  const principal = parseFloat(document.getElementById("principal").value);
  const annualRate = parseFloat(document.getElementById("rate").value);
  const tenure = parseInt(document.getElementById("tenure").value);
  const result = document.getElementById("result");

  if (!principal || principal <= 0 || !annualRate || annualRate <= 0 || !tenure || tenure <= 0) {
    result.innerHTML = "Please enter valid positive values for all inputs.";
    result.style.color = "#d9534f";
    return;
  }

  // Monthly interest rate
  const monthlyRate = annualRate / (12 * 100);

  // EMI formula
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);

  result.innerHTML = `Your monthly EMI is ₹${emi.toFixed(2)}`;
  result.style.color = "#007acc";
}
