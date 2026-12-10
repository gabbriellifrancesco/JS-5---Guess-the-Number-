/*let cars = ["Lanica", "BMW", "Mercedes", "Lamborghini", "Audi", "Dacia"];
cars.length;
cars.push("ferrari");//aggiugni "Ferrari".
cars.pop();//togli l'ultimo.
cars.includes("BMW");//controlla il vettore per vedere se bmw è dentro il vettore.
cars.indexOf("lancia");//resistuisce l'indice di lancia.
cars.indexOf("toyota");//resistuisce -1 perché non c'è;
cars.push("Lancia");
//se metto un altra lancia, e faccio indexOF mi da la prima lancia.
cars.lastIndexOf("Lancia");//se ce n'è più di uno si può usare questo per predere l'ultimo.

cars.join();*/


let conta = 7;
let random;
let numeri_inseriti = [];
random = Math.random() * 100;
random = parseInt(random);
console.log(random);

function istruzioni() {
    let p;
    p = document.getElementById("istruzioni");
    p.classList.toggle("nascosto")
}
function gioca() {
    let p;
    p = document.getElementById("gioco");
    p.classList.toggle("nascosto");
}
function check() {
    let input;
    let suggerimenti;
    let risultato;
    let sfondo;
    let tentativi;
    let numeri_inseriti_output;

    input = document.getElementById("input").value;
    input = parseInt(input);

    suggerimenti = document.getElementById("suggerimenti");

    risultato = document.getElementById("risultato");

    sfondo = document.getElementById("gioco");

    tentativi = document.getElementById("tentativi");


    if (numeri_inseriti.includes(input) == true) {
        alert("Numero già inserito... Riprova");
    } else {
        if (conta != 1) {
            numeri_inseriti.push(input);
            if (input < random) {
                suggerimenti.innerHTML = "Il numero che cerchi è più grande.";
            } else if (input > random) {
                suggerimenti.innerHTML = "Il numero che cerchi è più piccolo.";
            } else {
                risultato.innerHTML = "YOU WIN";

                //sfondo.style.background("green")

            }
            numeri_inseriti_output = document.getElementById("numeri_ins");
            numeri_inseriti_output.innerHTML = numeri_inseriti;
            conta--;
            tentativi.innerHTML = conta;
        } else {
            numeri_inseriti.push(input);
            if (input < random) {
                suggerimenti.innerHTML = "Il numero che cerchi è più grande.";
            } else {
                suggerimenti.innerHTML = "Il numero che cerchi è più piccolo.";
            }
            risultato.innerHTML = "YOU LOSE - il numero era " + random + ".";

            numeri_inseriti_output = document.getElementById("numeri_ins");
            numeri_inseriti_output.innerHTML = numeri_inseriti;
            conta--;
            tentativi.innerHTML = conta;
            sfondo.style.background("red");
        }
    }





}

