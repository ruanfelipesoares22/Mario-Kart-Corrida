const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const characters = [
  { NOME: "Mario", VELOCIDADE: 4, MANOBRABILIDADE: 3, PODER: 3, PONTOS: 0 },
  { NOME: "Peach", VELOCIDADE: 3, MANOBRABILIDADE: 4, PODER: 2, PONTOS: 0 },
  { NOME: "Yoshi", VELOCIDADE: 2, MANOBRABILIDADE: 4, PODER: 3, PONTOS: 0 },
  { NOME: "Bowser", VELOCIDADE: 5, MANOBRABILIDADE: 2, PODER: 5, PONTOS: 0 },
  { NOME: "Luigi", VELOCIDADE: 3, MANOBRABILIDADE: 4, PODER: 4, PONTOS: 0 },
  { NOME: "Donkey Kong", VELOCIDADE: 2, MANOBRABILIDADE: 2, PODER: 5, PONTOS: 0 },
];

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

async function chooseCharacter(playerNumber) {
  console.log(`\nEscolha o Jogador ${playerNumber}:`);
  characters.forEach((char, index) => {
    console.log(`${index + 1} - ${char.NOME}`);
  });

  let choice;
  do {
    choice = await ask("Digite o número do personagem: ");
    choice = parseInt(choice);
  } while (choice < 1 || choice > characters.length);

  return { ...characters[choice - 1] };
}

async function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
  const random = Math.random();
  if (random < 0.33) return "RETA";
  if (random < 0.66) return "CURVA";
  return "CONFRONTO";
}

async function logRollResult(name, skill, dice, attribute) {
  console.log(`${name} 🎲 ${skill}: ${dice} + ${attribute} = ${dice + attribute}`);
}

async function playRaceEngine(player1, player2) {
  for (let round = 1; round <= 5; round++) {
    console.log(`\n🏁 Rodada ${round}`);

    const block = await getRandomBlock();
    console.log(`Bloco: ${block}`);

    const dice1 = await rollDice();
    const dice2 = await rollDice();

    let total1 = 0;
    let total2 = 0;

    if (block === "RETA") {
      total1 = dice1 + player1.VELOCIDADE;
      total2 = dice2 + player2.VELOCIDADE;

      await logRollResult(player1.NOME, "Velocidade", dice1, player1.VELOCIDADE);
      await logRollResult(player2.NOME, "Velocidade", dice2, player2.VELOCIDADE);
    }

    if (block === "CURVA") {
      total1 = dice1 + player1.MANOBRABILIDADE;
      total2 = dice2 + player2.MANOBRABILIDADE;

      await logRollResult(player1.NOME, "Manobrabilidade", dice1, player1.MANOBRABILIDADE);
      await logRollResult(player2.NOME, "Manobrabilidade", dice2, player2.MANOBRABILIDADE);
    }

    if (block === "CONFRONTO") {
      total1 = dice1 + player1.PODER;
      total2 = dice2 + player2.PODER;

      console.log(`${player1.NOME} 🥊 vs ${player2.NOME}`);

      await logRollResult(player1.NOME, "Poder", dice1, player1.PODER);
      await logRollResult(player2.NOME, "Poder", dice2, player2.PODER);

      if (total1 > total2 && player2.PONTOS > 0) player2.PONTOS--;
      if (total2 > total1 && player1.PONTOS > 0) player1.PONTOS--;
    }

    if (block !== "CONFRONTO") {
      if (total1 > total2) player1.PONTOS++;
      else if (total2 > total1) player2.PONTOS++;
    }

    console.log(`${player1.NOME}: ${player1.PONTOS} ponto(s)`);
    console.log(`${player2.NOME}: ${player2.PONTOS} ponto(s)`);
  }
}

async function declareWinner(player1, player2) {
  console.log("\n🏆 Resultado Final");
  console.log(`${player1.NOME}: ${player1.PONTOS}`);
  console.log(`${player2.NOME}: ${player2.PONTOS}`);

  if (player1.PONTOS > player2.PONTOS)
    console.log(`${player1.NOME} venceu! 🏆`);
  else if (player2.PONTOS > player1.PONTOS)
    console.log(`${player2.NOME} venceu! 🏆`);
  else console.log("Empate!");
}

(async function main() {
  const player1 = await chooseCharacter(1);
  let player2 = await chooseCharacter(2);

  while (player1.NOME === player2.NOME) {
    console.log("Jogadores não podem ser iguais. Escolha novamente.");
    player2 = await chooseCharacter(2);
  }

  console.log(`\n🚨 Corrida entre ${player1.NOME} e ${player2.NOME} começando!`);

  await playRaceEngine(player1, player2);
  await declareWinner(player1, player2);

  rl.close();
})();