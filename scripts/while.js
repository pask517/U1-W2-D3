// CICLI
// Un ciclo altro non è che la ripetizione in serie di un determinato blocco di
// istruzioni

// nella programmazione esistono DUE TIPOLOGIE:
// a) i cicli che eseguono delle istruzioni un numero PREDETERMINATO di volte
// b) i cicli che eseguono delle istruzioni un numero NON predeterminato di volte

// b)
// CICLO WHILE
// un ciclo "while" è una struttura che ripete un blocco di istruzioni fino
// a raggiungere un determinato risultato
// ATTENZIONE -> lo potrebbe ripetere all' infinito

// un ciclo while viene ri-eseguito al termine del blocco fino a che la condizione
// prefissata RIMANE TRUE

let counter = 5

while (counter < 10) {
  console.log("DENTRO IL CICLO,VALORE DI COUNTER", counter)
  counter = counter + 1 //incrementare la variabile counter di 1
}

console.log("CICLO WHILE TERMINATO", counter)

// facciamo un esempio vero...
let anotherCounter = 0
// vogliamo stampare un messaggio una volta che anotherCounter raggiunge il
// valore 10
//però questa volta NON INCREMENTEREMO SEMPRE DELLO STESSO VALORE...
// inrementeremo anotherCounter di un valore compreso tra 0.00001 e 0.9999

while (anotherCounter < 5) {
  console.log("SONO ANCORA NEL CICLO,ANTOHERCOUNTER VALE", anotherCounter)
  anotherCounter = anotherCounter + Math.random()
  // abbiamo questa volta incrementato anotherCounter di un valore "imprevedibile"
}
console.log("CICLO TERMINATO CON", anotherCounter)

// lancio di un dado con Math.random()
Math.random()
// Math.random() estrae un numero casuale tra 0.0000000001 e 0.9999999999999
// in javascript esistono anche modi per arrotondare i numeri : Math.floor() e Math.ceil()

Math.random() * 6 // 0.00000001* 6     0.99999999 * 6

console.log(Math.ceil(Math.random() * 6)) // 1       6

//a)
// CICLO FOR
// un CICLO FOR è una struttura che serve a ripetere un blocco di istruzioni
// un numero PREFISSATO di volte

// un ciclo for viene utlizzato per ripetere 1,10,100000 volte determinate
// righe di codice

// for( inizializzazione variabile; condizione; incremento automatico variabile; ){ codice da ripetere }
// for( let i = 0 ; i < 10 ; i++ ){ codice da ripetere }
