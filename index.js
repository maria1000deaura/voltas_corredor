const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

let voltas = 0;
let melhor = Infinity;
let pior = 0;
let somaTempo = 0;

console.log("=== Registro de Voltas ===\n");

function registrarVolta() {
  readline.question("Tempo da volta (segundos): ", (tempo) => {
    tempo = Number(tempo);
    voltas++;
    somaTempo += tempo;

    if (tempo < melhor) melhor = tempo;
    if (tempo > pior) pior = tempo;

    readline.question("Registrar outra volta? (S/N): ", (resposta) => {
      if (resposta.toUpperCase() === "S") {
        registrarVolta();
      } else {
        console.log("\n=== RESULTADOS ===");
        console.log(`Número total de voltas: ${voltas}`);
        console.log(`Melhor tempo: ${melhor} segundos`);
        console.log(`Pior tempo: ${pior} segundos`);
        console.log(`Tempo médio: ${(somaTempo/voltas).toFixed(1)} segundos`);
        readline.close();
      }
    });
  });
}

registrarVolta();