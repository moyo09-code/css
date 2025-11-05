const secretNumber = Math.floor(Math.random() * 10) + 1;
let guess = null;

while (guess !== secretNumber) {
  guess = parseInt(prompt("Guess a number between 1 and 10:"));
  if (guess < secretNumber) {
    alert("Too low! Try again.");
  } else if (guess > secretNumber) {
    alert("Too high! Try again.");
  } else if (guess === secretNumber) {
    alert("🎉 Correct! You guessed the number!");
  } else {
    alert("Please enter a valid number.");
  }
}