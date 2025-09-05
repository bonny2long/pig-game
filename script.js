'use strict';
console.log('Loving the journey');

const scoreZeroEl = document.getElementById('score--0');
const scoreOneEl = document.getElementById('score--1');
const diceEl = document.querySelector('.dice');
const newGameBtn = document.querySelector('.btn--new');
const rollDiceBtn = document.querySelector('.btn--roll');
const holdScoreBtn = document.querySelector('.btn--hold');
const playerOneEl = document.querySelector('.player--0');
const playerTwoEl = document.querySelector('.player--1');
const currentUserOneEl = document.querySelector('#current--0');
const currentUserTwoEl = document.querySelector('#current--1');

//Initial State of Game
const PLAYER_SWITCH = 1;
const RESET_CURRENT_SCORE = 0;
const POINTS_NEEDED_TO_WIN = 100;
let scores, currentScore, playing, activePlayer;

function resetUI() {
  scoreZeroEl.textContent = 0;
  scoreOneEl.textContent = 0;
  currentUserOneEl.textContent = 0;
  currentUserTwoEl.textContent = 0;
  diceEl.classList.add('hidden');
}

function initialGameSetting() {
  scores = [0, 0];
  currentScore = 0;
  playing = true;
  activePlayer = 0;

  //Reset the UI
  resetUI();

  //Hide dice
  diceEl.classList.add('hidden');

  //Reset player styles
  playerOneEl.classList.remove('player--winner');
  playerTwoEl.classList.remove('player--winner');
  playerOneEl.classList.add('player--active');
  playerTwoEl.classList.remove('player--active');
}
initialGameSetting();

const switchPlayers = function () {
  document.getElementById(`current--${activePlayer}`).textContent =
    RESET_CURRENT_SCORE;
  activePlayer = activePlayer === 0 ? 1 : 0;
  currentScore = RESET_CURRENT_SCORE;

  playerOneEl.classList.toggle('player--active');
  playerTwoEl.classList.toggle('player--active');
};

//Start Game
rollDiceBtn.addEventListener('click', function () {
  if (playing) {
    const diceRoll = Math.trunc(Math.random() * 6) + 1;

    //Show the Dice
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${diceRoll}.png`;

    // Add points and switch players if they roll a one
    if (diceRoll !== PLAYER_SWITCH) {
      currentScore += diceRoll;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      switchPlayers();
    }
  }
});

//Collecting points and winning game
holdScoreBtn.addEventListener('click', function () {
  if (playing) {
    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];

    //Win Game Logic
    if (scores[activePlayer] >= POINTS_NEEDED_TO_WIN) {
      playing = false;
      diceEl.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
    }
    switchPlayers();
  }
});

//Resetting Game
newGameBtn.addEventListener('click', function () {
  initialGameSetting();
});
