/*---------------- Cicli -----------------*/
//1.Stampa i numeri da 1 a 10 usando un ciclo for.

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

//2.Stampa i numeri da 1 a 10 usando un ciclo while.

let num = 1;
while (num <= 10) {
  console.log(num);
  num++;
}

/* 3.Chiedi un numero N all'utente.
Stampa i numeri da 0 a N usando un ciclo for. */

const n = Number(prompt(`Vuoi stampare i numeri da 0 a ...?`));
for (let i = 0; i <= n; i++) {
  console.log(i);
}

/* 4. Chiedi un numero N all'utente.
Stampa i numeri da 0 a N usando un ciclo while. */

const n = Number(prompt(`Vuoi stampare i numeri da 0 a ...?`));
let i = 0;
while (i <= n) {
  console.log(i);
  i++;
}

//5.Stampa la tabellina del 5.

const n = 5;
for (i = 0; i <= 10; i++) {
  const table = i * n;
  console.log(`${i} x ${n} = ${table}`);
}

//6.Chiedi all'utente una parola e un numero N. Stampa quella parola N volte.

const word = prompt(`Inserisci una parola: `);
const n = Number(prompt(`Quante volte vuoi ripeterla? `));
let i = 1;
while (i <= n) {
  console.log(word);
  i++;
}

/* 7.Chiedi un numero N all'utente. Calcola la somma di tutti i numeri da 1 a N e stampa il risultato.
const n = Number(prompt(`Inserisci un numero: `)); */

let i = 1;
let sum = 0;
while (i <= n) {
  sum = sum + i;
  i++;
}
console.log(`La somma di tutti i numeri da 1 a ${n} è: ${sum}`);

/* 8.Chiedi all'utente di inserire il prezzo di un prodotto.
Continua a chiedere prezzi e sommarli al totale finché l'utente non inserisce "0" per terminare.
Stampa il totale della spesa. */

let sum = 0;
let price = null;
do {
  price = Number(prompt(`Inserisci il prezzo di un prodotto (€): `));
  sum = sum + price;
} while (price !== 0);
console.log(`La somma di tutti i prezzi è: ${sum}€`);

/* 9.L'utente ha 3 tentativi per indovinare la password.
Stampa "Benvenuto" se riesce nei tentativi consentiti, altrimenti "Bloccato"  */

const password = "1234";
let isGuessed = false;

for (let i = 1; i <= 3; i++) {
  let passwordAttempt = prompt(`Inserisci la password: `);
  if (password === passwordAttempt) {
    isGuessed = true;
    break;
  }
}

if (isGuessed) {
  console.log(`Benvenuto`);
} else {
  console.log(`Bloccato`);
}

/* 10.Il computer pensa a un numero tra 1 e 100. L'utente indovina.
Dopo ogni tentativo sbagliato,
il computer dice "Troppo alto" o "Troppo basso" per aiutare l'utente.*/

const randomNum = Math.floor(Math.random() * 100) + 1;
let isGuessed = false;

do {
  let userNum = Number(prompt(`Inserisci un numero compreso tra 1 e 100: `));
  if (userNum === randomNum) {
    isGuessed = true;
    alert(`Hai indovinato!`);
  } else if (userNum > randomNum) {
    alert(`Troppo alto`);
  } else {
    alert(`Troppo basso`);
  }
} while (!isGuessed);

/* --------------- Array --------------------*/
/* 1.Crea un array vuoto.
Chiedi per 6 volte all’utente di inserire un numero,
se è dispari inseriscilo nell’array. */

const array = [];
for (let i = 1; i <= 6; i++) {
  let num = Number(prompt(`Inserisci un numero: `));

  if (num % 2 !== 0) {
    array.push(num);
  }
}
console.table(array);

/* 2.Dato l'array di numeri [10, 21, 6, 73, 9, 14, 44],
crea un array con soli numeri pari */

const numbers = [10, 21, 6, 73, 9, 14, 44];
const evenNumbers = [];

for (let i = 0; i < numbers.length; i++) {
  const numbersItem = numbers[i];

  if (numbersItem % 2 === 0) {
    evenNumbers.push(numbersItem);
  }
}
console.table(evenNumbers);

/* 3.Dato un array di temperature settimanali [19, 21, 18, 23, 25, 22, 20],
trova il valore massimo e trova il valore minino */

const temperature = [19, 21, 18, 23, 25, 22, 20];
let max = 99;
let min = 0;

for (let i = 0; i < temperature.length; i++) {
  if (temperature[i] > min) {
    min = temperature[i];
  } else if (temperature[i] < max) {
    max = temperature[i];
  }
}
console.log(max);
console.log(min);

//4.Dato l'array di voti [6, 8, 4, 9, 5, 7, 10], calcolare la media dei voti.

const votes = [6, 8, 4, 9, 5, 7, 10];
let sum = 0;

for (let i = 0; i < votes.length; i++) {
  sum = sum + votes[i];
}
const average = sum / votes.length;
console.log(average);

/* 5.Dato l'array ['Marco', 'Anna', 'Luca', 'Giulia', 'Tommaso'],
crea un nuovo array con solo i nomi che hanno più di 4 lettere */

const names = ["Marco", "Anna", "Luca", "Giulia", "Tommaso"];
const newNames = [];

for (let i = 0; i < names.length; i++) {
  if (names[i].length > 4) {
    newNames.push(names[i]);
  }
}
console.table(newNames);

/* 6.Chiedi all'utente 5 numeri e salvali in un array.
Alla fine calcola e stampa la somma di tutti i numeri inseriti. */

const array = [];
let sum = 0;

for (let i = 1; i <= 5; i++) {
  array[i] = Number(prompt(`Inserisci un numero: `));
  sum = sum + array[i];
}
console.log(sum);

/* 7. Genera 10 numeri random e salvali in un array.
I numeri nell'array devono essere univoci
(non ci devono essere ripetizioni dello stesso numero all'interno dell'array) */

const numbers = [];

while (numbers.length < 10) {
  let randomNum = Math.floor(Math.random() * 10);
  let isUgual = false;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === randomNum) {
      isUgual = true;
      break;
    }
  }
  if (!isUgual) {
    numbers.push(randomNum);
  }
}
console.table(numbers);

//8.Da un estratto conto bancario (array), estrai solo le ultime 3 transazioni effettuate.

const bankAccount = [
  "Prelevati 500€",
  "Accreditati 200€",
  "Bonifico di 1400€",
  "Acquisto Amazon 50€",
  "Addebito di 90€",
];

for (let i = bankAccount.length - 3; i < bankAccount.length; i++) {
  console.table(bankAccount[i]);
}
