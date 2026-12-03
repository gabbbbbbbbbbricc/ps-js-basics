// PS: JavaScript Basics — 7.1 Beginner level (exercises 1–25)
import { section } from "./console-mirror.js";

export function runBeginner() {
  // ---------- Section 1: Variables and Data Types ----------
  section("1. Variable Declaration");
  const userName = "Amina";
  const userAge = 19;
  const isStudent = true;
  console.log(userName, userAge, isStudent);

  section("2. String Concatenation");
  const firstName = "Amina";
  const lastName = "Shaidullaeva";
  const fullName = firstName + " " + lastName;
  console.log(fullName);

  section("3. Basic Arithmetic");
  const num1 = 10;
  const num2 = 5;
  console.log("sum:", num1 + num2);
  console.log("difference:", num1 - num2);
  console.log("product:", num1 * num2);
  console.log("quotient:", num1 / num2);

  section("4. Type Check");
  const testValue = 42;
  console.log(typeof testValue); // "number"

  // ---------- Section 2: Conditional Statements ----------
  section("5. Even or Odd");
  const checkNumber = 17;
  if (checkNumber % 2 === 0) {
    console.log(`${checkNumber} is even`);
  } else {
    console.log(`${checkNumber} is odd`);
  }

  section("6. Age Check");
  const age = 20;
  if (age >= 18) {
    console.log("Can vote");
  } else {
    console.log("Cannot vote yet.");
  }

  section("7. Grade Determiner");
  const score = 85;
  let grade;
  if (score >= 90) {
    grade = "A";
  } else if (score >= 80) {
    grade = "B";
  } else if (score >= 70) {
    grade = "C";
  } else {
    grade = "F";
  }
  console.log(`Score ${score} → grade ${grade}`);

  section("8. Ternary Operator");
  console.log(age >= 18 ? "Can vote" : "Cannot vote yet.");

  section("9. Comparison Operators");
  const temp1 = 25;
  const temp2 = "25";
  if (temp1 === temp2) {
    console.log("temp1 and temp2 are strictly equal");
  } else {
    console.log("temp1 and temp2 are NOT strictly equal (different types)");
  }

  // ---------- Section 3: Loops ----------
  section("10. For Loop (Counting)");
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }

  section("11. While Loop (Countdown)");
  let countdown = 5;
  while (countdown >= 1) {
    console.log(countdown);
    countdown--;
  }

  section("12. Sum of Numbers 1..50");
  let sum = 0;
  for (let i = 1; i <= 50; i++) {
    sum += i;
  }
  console.log(sum); // 1275

  section("13. Skipping Numbers (skip 7)");
  for (let i = 1; i <= 10; i++) {
    if (i === 7) continue;
    console.log(i);
  }

  section("14. Loop with Condition (break at 15)");
  for (let i = 1; i <= 20; i++) {
    if (i === 15) break;
    console.log(i);
  }

  // ---------- Section 4: Functions ----------
  section("15. Simple Function");
  function greetUser(name) {
    return `Hello, ${name}!`;
  }
  console.log(greetUser("Amina"));

  section("16. Function with Calculation");
  function calculateArea(width, height) {
    return width * height;
  }
  console.log(calculateArea(5, 8)); // 40

  section("17. Arrow Function");
  const calculateAreaArrow = (width, height) => width * height;
  console.log(calculateAreaArrow(5, 8));

  section("18. Function Scope");
  function showMessage() {
    const localMessage = "I live inside showMessage()";
    return localMessage;
  }
  showMessage();
  try {
    // eslint-disable-next-line no-undef
    console.log(localMessage);
  } catch (error) {
    console.error(error.name + ": " + error.message);
    console.log(
      "Explanation: localMessage is declared with const inside the function, " +
        "so it only exists in that function's scope. Outside of it the name is not defined."
    );
  }

  section("19. Default Parameter");
  function power(base, exponent = 2) {
    return base ** exponent;
  }
  console.log("power(4) =", power(4)); // 16
  console.log("power(2, 5) =", power(2, 5)); // 32

  // ---------- Section 5: Arrays ----------
  section("20. Array Declaration & Access");
  const colors = ["Red", "Green", "Blue"];
  console.log(colors);
  console.log(colors[1]);

  section("21. Adding to Array");
  colors.push("Yellow");
  console.log(colors);

  section("22. Array Iteration");
  const numbers = [2, 4, 6, 8, 10];
  numbers.forEach((n) => console.log(n));

  section("23. Array Sum");
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  console.log(total); // 30

  section("24. Finding Largest");
  const data = [12, 47, 3, 89, 25];
  console.log(Math.max(...data)); // 89

  section("25. Array of Objects (Bonus)");
  const books = [
    { title: "Eloquent JavaScript", pages: 472 },
    { title: "You Don't Know JS", pages: 278 },
  ];
  console.log(books[1].title);
}
