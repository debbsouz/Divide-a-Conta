const billAmountInput = document.getElementById('bill-amount');
const peopleCountInput = document.getElementById('people-count');
const customTipInput = document.getElementById('custom-tip');
const tipButtons = document.querySelectorAll('.tip-btn');
const resetButton = document.getElementById('reset-btn');
const tipPerPersonDisplay = document.getElementById('tip-per-person');
const totalPerPersonDisplay = document.getElementById('total-per-person');

let billValue = 0.0;
let tipValue = 0.15;
let peopleValue = 1;

function calculate() {
  if (peopleValue < 1) {
    return; 
  }

    const tipAmount = billValue * tipValue;
    const totalAmount = billValue + tipAmount;
    const tipPerPerson = tipAmount / peopleValue;
    const totalPerPerson = totalAmount / peopleValue;

      tipPerPersonDisplay.textContent = `R$${tipPerPerson.toFixed(2)}`;
      totalPerPersonDisplay.textContent = `R$${totalPerPerson.toFixed(2)}`;
}

billAmountInput.addEventListener('input', () => {
  billValue = parseFloat(billAmountInput.value) || 0;
  calculate();
});

peopleCountInput.addEventListener('input', () => {
  peopleValue = parseInt(peopleCountInput.value) || 1;
  calculate();
});

tipButtons.forEach(button => {
  button.addEventListener('click', (event) => {
  tipButtons.forEach(btn => btn.classList.remove('active'));
      event.target.classList.add('active');
  tipValue = parseFloat(event.target.innerText.replace('%', '')) / 100;

      customTipInput.value = '';

    calculate();
  });
});

customTipInput.addEventListener('input', () => {
    tipButtons.forEach(btn => btn.classList.remove('active'));

    tipValue = parseFloat(customTipInput.value) / 100 || 0;
    calculate();
});

resetButton.addEventListener('click', () => {
  billAmountInput.value = '';
  peopleCountInput.value = '';
  customTipInput.value = '';

  billValue = 0.0;
  tipValue = 0.15;
  peopleValue = 1;

  tipButtons.forEach(btn => btn.classList.remove('active'));
  document.querySelector('.tip-btn.active')?.classList.remove('active'); // Remove o ativo atual
  document.querySelector('button.tip-btn[value="0.15"]'); // Define 15% como padrão
  tipButtons[2].classList.add('active');


  calculate();
});

calculate();
