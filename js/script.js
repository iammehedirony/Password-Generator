// DOM Elements - all the elements we need from HTML
const passwordInput = document.getElementById("password");
const copyButton = document.getElementById("copy-btn");

const lengthSlider = document.getElementById("length");
const lengthDisplay = document.getElementById("length-value");

const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");

const strengthText = document.getElementById("strength-container p");
const strengthLabel = document.getElementById("strength-label");
const strengthBar = document.getElementById("strength-bar");




// Character sets
const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const numberCharacters = "0123456789";
const symbolCharacters = "!@#$%^&*()-_=+[]{}|;:,.<>?/";


lengthSlider.addEventListener('input',()=> {
lengthDisplay.innerText = lengthSlider.value
})


lengthSlider.addEventListener('input', makePassword)
uppercaseCheckbox.addEventListener('input', makePassword)
lowercaseCheckbox.addEventListener('input', makePassword)
numbersCheckbox.addEventListener('input', makePassword)
symbolsCheckbox.addEventListener('input', makePassword)
window.addEventListener("DOMContentLoaded", makePassword);


function makePassword() {
  const length = Number(lengthSlider.value)
  const includeUppercase = uppercaseCheckbox.checked;
  const includeLowercase = lowercaseCheckbox.checked;
  const includeNumbers = numbersCheckbox.checked;
  const includeSymbols = symbolsCheckbox.checked;


  if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols){
    return alert('please select atleast 1 options')
    
  }

   const newPassword  = createRandomPassword(length,includeUppercase,includeLowercase,includeNumbers,includeSymbols)
   passwordInput.value = newPassword
  
   const progrossScore = progrossScoreFunc(newPassword)

}


function createRandomPassword(
  length,
  includeUppercase,
  includeLowercase,
  includeNumbers,
  includeSymbols
) {
  let allCharacters = "";
  // ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+[]{}|;:,.<>?/

  if (includeUppercase) allCharacters += uppercaseLetters;
  if (includeLowercase) allCharacters += lowercaseLetters;
  if (includeNumbers) allCharacters += numberCharacters;
  if (includeSymbols) allCharacters += symbolCharacters;

  let password = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allCharacters.length);
    password += allCharacters[randomIndex];
  }

  return password;

 
}

function progrossScoreFunc(password) {
  const passwordLength = password.length;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSymbols = /[!@#$%^&*()-_=+[\]{}|;:,.<>?]/.test(password);

  let strengthScore = 0;

  strengthScore += Math.min(passwordLength * 2, 40)
  
  if (hasUppercase) strengthScore += 15;
  if (hasLowercase) strengthScore += 15;
  if (hasNumbers) strengthScore += 15;
  if (hasSymbols) strengthScore += 15;

  if (passwordLength < 8) strengthScore = Math.min(strengthScore, 40)
  
  const barScore = Math.max(5, Math.min(strengthScore, 100))
  

  strengthBar.style.width = `${barScore}%`

  let strengthLabelText = "";
  let barColor = "";
  let color = '';

  if (strengthScore <= 40) {
    // weak password
    barColor = "red";
    strengthLabelText = "Weak";
    color = 'red'
  } else if (strengthScore < 70) {
    // Medium password
    barColor = "#fbd38d"; // Yellow
    strengthLabelText = "Medium";
    color = '#fbd38d'
  } else {
    // Strong password
    barColor = "#68d391"; // Green
    strengthLabelText = "Strong";
    color = '#68d391'
  }

  strengthBar.style.backgroundColor = barColor;
  strengthLabel.textContent = strengthLabelText;
  strengthLabel.style.color = color
}

copyButton.addEventListener('click', () => {
  if (!passwordInput) return
  
  navigator.clipboard.writeText(passwordInput.value)
  .then(()=> showSuccess())
  .then(err=> console.log(err))
})


function showSuccess() {
  copyButton.classList.remove('fa-regular','fa-copy')
  copyButton.classList.add("fas", "fa-check")
  copyButton.style.color = "#48bb78"

  setTimeout(() => {
    copyButton.classList.add('fa-regular','fa-copy')
  copyButton.classList.remove("fas", "fa-check")
  copyButton.style.color = "#56A756"
  } ,1500)
}