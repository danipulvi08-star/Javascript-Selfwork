// Inizio
let name = "Matteo";

console.log("Presentati:");

alert("Ciao a tutti mi chiamo " + name);
console.log("Ciao a tutti mi chiamo " + name);
// Fine


// Inizio
let check = true;

let age = prompt("Quanti anni hai?");
let answer;

if (Number(age) >= 18) {
  // ramo V (vero)
  answer = "Sei maggiorenne, puoi prendere la patente";
} else {
  // ramo F (falso)
  answer = "Sei minorenne, non puoi prendere la patente";
  check = false;
}

alert(answer);
console.log(answer);
console.log("check =", check);
// Fine