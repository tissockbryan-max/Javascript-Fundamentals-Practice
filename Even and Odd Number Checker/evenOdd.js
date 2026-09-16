window.alert(`EVEN/ODD NUMBER CHECKER\n`);
let number = Number(window.prompt(`Enter your number: `));
let result =
  number % 2 == 0
    ? window.alert(`The number -> ${number} is [EVEN]`)
    : window.alert(`The number -> ${number} is [ODD]`);
