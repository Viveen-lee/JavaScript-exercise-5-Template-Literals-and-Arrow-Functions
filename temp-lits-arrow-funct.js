// TODO: Create a multiline string using template literals

let multilineString = `Hey there!,
This is Viveen,
I am lost;`
console.log(multilineString);

// TODO: Create a function that uses template literals for HTML generation

function generateHTML(title, content) {
  return `<div class="container">
    <h1>${title}</h1>
    <p>${content}</p>
  </div>`;
}
console.log(generateHTML("Viveen Webpage", "Viveen is lost within her webpage, find her!!"));

// TODO: Convert regular functions to arrow functions

const subtract = (num1, num2) => num1 - num2;
console.log(subtract(20, 5));


// TODO: Use arrow functions with array methods

const numbers = [9, 16, 30, 45, 70];

const filteredNumbers = numbers.filter((numbers) => numbers > 20);
console.log(filteredNumbers);

const total = numbers.reduce((currentTotal, numbers) => currentTotal + numbers, 0);
console.log(total);

const hasEvenNumber = numbers.some((numbers) => numbers % 2 === 0);
console.log(hasEvenNumber);