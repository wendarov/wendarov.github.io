const balanceElement = document.getElementById('balance');
const starButton = document.getElementById('starButton');

let displayedBalance = 0;
let targetBalance = 0;

function animateBalance() {
  if (displayedBalance < targetBalance) {
    displayedBalance += 1;
    balanceElement.textContent = displayedBalance;
    setTimeout(animateBalance, 60);
  }
}

starButton.addEventListener('click', () => {
  targetBalance += 1;
  if (displayedBalance < targetBalance) {
    animateBalance();
  }
});
