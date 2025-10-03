//Initial Scores
let score1 = 0;
let score2 = 0;
let current1 = 0;
let current2 = 0;
let player1Turn = true;
let gameOver = false;

//DOM Elements
const img1 = document.querySelector(".img1");
const img2 = document.querySelector(".img2");
const rollButton = document.getElementById("roll");
const holdButton = document.getElementById("hold");
const restartButton = document.getElementById("restart"); 
const score1Display = document.getElementById("score1");
const score2Display = document.getElementById("score2");
const current1Display = document.getElementById("current1");
const current2Display = document.getElementById("current2");
const winnerDisplay = document.getElementById("winner");


rollButton.addEventListener("click", function() {
  if (!gameOver) {
   
    rollButton.disabled = true;

    let randomNumber = Math.floor(Math.random() * 6) + 1;
    let diceVideo = "img/dice" + randomNumber + ".mp4";

    
    if (player1Turn) {
      img2.pause();
    } else {
      img1.pause();
    }

    
    const activeDice = player1Turn ? img1 : img2;
    activeDice.classList.add("rolling");

    activeDice.setAttribute("src", diceVideo);
    activeDice.addEventListener('loadeddata', function() {
      activeDice.addEventListener('canplaythrough', function() {
        activeDice.play(); 

        setTimeout(() => {
          activeDice.classList.remove("rolling");
          activeDice.currentTime = 0; 
          setTimeout(() => {
            activeDice.pause(); 

            setTimeout(() => {
              if (randomNumber !== 1) {
                if (player1Turn) {
                  current1 += randomNumber;
                  current1Display.textContent = "Current: " + current1;
                } else {
                  current2 += randomNumber;
                  current2Display.textContent = "Current: " + current2;
                }
              } else {
                if (player1Turn) {
                  current1 = 0;
                  current1Display.textContent = "Current: 0";
                } else {
                  current2 = 0;
                  current2Display.textContent = "Current: 0";
                }
                switchPlayer();
              }

              
              rollButton.disabled = false;
            }, ); 
          }, 1000); 
          

          
        }, 100); 
      }, { once: true });
    }, { once: true }); 
  }
});


holdButton.addEventListener("click", function() {
  if (!gameOver) {
    if (player1Turn) {
      score1 += current1;
      score1Display.textContent = "Score: " + score1;
      current1 = 0;
      current1Display.textContent = "Current: 0";
    } else {
      score2 += current2;
      score2Display.textContent = "Score: " + score2;
      current2 = 0;
      current2Display.textContent = "Current: 0";
    }

  
    if (score1 >= 100) {
      winnerDisplay.textContent = "Player 1 Wins!";
      gameOver = true;
    } else if (score2 >= 100) {
      winnerDisplay.textContent = "Player 2 Wins!";
      gameOver = true;
    } else {
      switchPlayer();
    }
  }
});


restartButton.addEventListener("click", function() {
  score1 = 0;
  score2 = 0;
  current1 = 0;
  current2 = 0;
  player1Turn = true;
  gameOver = false;

  score1Display.textContent = "Score: 0";
  score2Display.textContent = "Score: 0";
  current1Display.textContent = "Current: 0";
  current2Display.textContent = "Current: 0";
  winnerDisplay.textContent = "Player 1 Turn"; 
  img1.setAttribute("src", "img/dice6.mp4"); 
  img2.setAttribute("src", "img/dice6.mp4");
  img1.load();
  img2.load();
  img1.currentTime = 0; 
  img1.pause(); 
  img2.currentTime = 0; 
  img2.pause(); 
});


function switchPlayer() {
  player1Turn = !player1Turn;
  if (player1Turn) {
    winnerDisplay.textContent = "Player 1 Turn";
  } else {
    winnerDisplay.textContent = "Player 2 Turn";
  }
}