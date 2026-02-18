// projeto calculadora de partidas rankeadas
//Função que calcula o nível baseado nas vitórias e derrotas
function calcularNivel (vitorias, derrotas) {
    //Calcula o saldo da vitória
    let saldoVitorias = vitorias - derrotas;
    let nivel;

    //Determina o nível baseado na quantidade de vitórias
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else if (vitorias >= 101) {
        nivel = "Imortal";
    }

    //Retorna o saldo e o nível
    return { saldo: saldoVitorias, nivel: nivel };
}





// Array de jogadores (lista de dados)
const jogadores = [
    { nome: "joão", vitorias: 5, derrotas: 2 },
    { nome: "Maria", vitorias: 15, derrotas: 5 },
    { nome: "Pedro", vitorias: 30, derrotas: 10 },
    { nome: "Ana", vitorias: 65, derrotas: 20 },
    { nome: "Carlo", vitorias: 85, derrotas: 15 },
    { nome: "Julia", vitorias: 95, derrotas: 30 },
    {nome: "Lucas", vitorias: 150, derrotas: 40 }
];

//Laço de repetição (for)
console.log ("=== RANKING DE JOGADORES ===\n");

for (let i = 0; i < jogadores.length; i ++) {
    // Pega um jogador da lista (posição i)
    let jogador = jogadores[i];

    // Chama a função para calcular o nível deste jogador
    let resultado = calcularNivel(jogador.vitorias, jogador.derrotas);

    //Mostra o resultado
    console.log(`Jogador: ${jogador.nome}`);
    console.log(`Vitórias: ${jogador.vitorias} | Derrotas: ${jogador.derrotas}`);
    console.log(`Saldo: ${resultado.saldo} | Nível: ${resultado.nivel}`);
    console.log("------------------------");
}

