// quero que você execute 4 vezes
//{
//    console.log("Ola mundo!");
//}
//console.log('teste');
//repetições:
// - Indefinidas = controladas por condições
// - Definidas = 
// - Recursivas = 
// - Interativas = 

// - Indefinidas
// Muito parecido com: if
//var semana = "Domingo";
//if (semana === "Domingo") {
//    console.log("Partiu clube");
//}

var contador = 5;
while (contador <= 4) {
    contador = contador + 1;
    console.log("Olá mundo!");
}

var contador1 = 1;

do {
    contador1 = contador1 + 1;
    while (contador <= 4) {
        contador = contador + 1;
        console.log("Olá mundo!");
    }
} while (contador1 <= 4)