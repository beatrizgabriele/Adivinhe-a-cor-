// Classe principal que controla o jogo
class Game {
  constructor(optionsCount = 4) {
    this.optionsCount = optionsCount; // Quantidade de opções de cor por rodada
    this.colors = [];                 // Array que armazena as cores da rodada
    this.correctColor = null;        // Cor correta que o jogador precisa adivinhar
    this.score = 0;                  // Pontuação do jogador
    this.round = 1;                  // Número da rodada atual
  }

  // Gera uma cor hexadecimal aleatória
  generateRandomColor() {
    const hex = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += hex[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Inicia uma nova rodada, gerando novas cores e escolhendo a correta
  startNewRound() {
    this.colors = [];
    for (let i = 0; i < this.optionsCount; i++) {
      this.colors.push(this.generateRandomColor());
    }
    this.correctColor = this.colors[Math.floor(Math.random() * this.colors.length)];
  }
}

// Instancia o jogo
const game = new Game();

// Seleção dos elementos do DOM
const colorCodeElement = document.getElementById("color-code");
const optionsContainer = document.getElementById("options-container");
const scoreElement = document.getElementById("score");
const roundElement = document.getElementById("round");
const feedbackMessage = document.getElementById("feedback-message");
const resetButton = document.getElementById("reset-button");

// Função que atualiza a interface do jogo
function renderGame() {
  scoreElement.textContent = game.score;
  roundElement.textContent = game.round;
  colorCodeElement.textContent = game.correctColor;
  optionsContainer.innerHTML = "";
  feedbackMessage.textContent = "";
  resetButton.classList.remove("visible");

  game.colors.forEach(color => {
    const option = document.createElement("div");
    option.classList.add("color-option");
    option.style.backgroundColor = color;
    option.dataset.color = color;
    optionsContainer.appendChild(option);
  });
}

// Lida com o clique nas opções de cor
optionsContainer.addEventListener("click", (event) => {
  const clicked = event.target;

  // Verifica se foi clicado em uma cor válida
  if (!clicked.classList.contains("color-option")) return;

  const selectedColor = clicked.dataset.color;
  const allOptions = document.querySelectorAll(".color-option");

  // Desativa todas as opções após o clique
  allOptions.forEach(opt => opt.style.pointerEvents = "none");

  if (selectedColor === game.correctColor) {
    clicked.classList.add("correct");
    feedbackMessage.textContent = "Correto!";
    game.score++;
  } else {
    clicked.classList.add("wrong");
    feedbackMessage.textContent = "Incorreto!";
    allOptions.forEach(opt => {
      if (opt.dataset.color === game.correctColor) {
        opt.classList.add("correct");
      }
    });
  }

  resetButton.classList.add("visible");
});

// Lida com o clique no botão "Próxima Rodada"
resetButton.addEventListener("click", () => {
  game.round++;
  game.startNewRound();
  renderGame();
});

// Inicializa o jogo ao carregar a página
window.addEventListener("DOMContentLoaded", () => {
  game.startNewRound();
  renderGame();
});
