let number = Number(prompt("Please enter a number:"));
let fact = 1;

if (number >= 1) {
  for (let i = 1; i <= number; i++) {
    fact *= i;
  }

  for (let i = 1; i <= number; i++) {
    let count = 0;
    for (let j = 1; j <= i; j++) {
      if (i % j == 0) {
        count++;
      }
    }
    if (count == 2) {
      document.write(`<div class="card prime">Prime number: ${i}</div>`);
    }

    let sum = 0;
    for (let j = 1; j < i; j++) {
      if (i % j == 0) {
        sum += j;
      }
    }
    if (sum == i) {
      document.write(`<div class="card perfect">Perfect number: ${i}</div>`);
    }
  }

  document.write(`<div class="factorial">Factorial of ${number} = ${fact}</div>`);
} else {
  document.write("<div class='factorial'>Please enter a number bigger than 0.</div>");
}
