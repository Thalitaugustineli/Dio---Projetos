// Calculadora de partidas Rankeadas

// Função para calcular a nova classificação
function calcularNivel(vitorias, derrotas) {
    let saldo = vitorias - derrotas;
    let nivel = "";
}

if(vitoria <10) {
nivel = "Ferro";
} else if (vitorias < 20) {
    nivel = "Bronze";
} else if (vitorias < 30) {
    nivel = "Prata";
}
else if (vitorias < 40) {
    nivel = "Ouro";
} else if (vitorias < 50) {
    nivel = "Diamante"
} else if (vitorias < 60) {
    nivel = "Lendário"
} else {
    nivel = "Imortal"
}

return {saldo, nivel};

// Entrada de dados
let vitorias = parseInt(prompt("Digite o número de vitórias: "));
let derrotas = parseInt(prompt("Digite o número de derrotas: "));

// Chamada da função
let resultado = calcularNivel(vitorias, derrotas);

// Saída final
console.log(`Seu saldo de vitórias é ${resultado.saldo} e sua nova classificação é ${resultado.nivel}`);