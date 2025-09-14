const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const introMusic = document.getElementById("introMusic");
introMusic.volume = 0.4;
introMusic.loop = true;

// Messages to type out after space pressed
const intro1 = "Happy Birthday Owen! I love you lots <3";
const intro2 = "Use arrow keys to move between rooms and space to ";
const intro3 = "interact with objects :)";
const intro4 = "Press [SPACE] to begin game";

const cakeArt =   `  
    iiiiiiiiiii
   |:H a p p y:|
 __|___________|__
|^^^^^^^^^^^^^^^^^|
|:B i r t h d a y:|
|                 |
~~~~~~~~~~~~~~~~~~~`;


let index1 = 0;
let index2 = 0;
let index3 = 0;
let time = 0;

let musicStarted = false;    // Has music started playing?
let animationRunning = false; // Are the typing animations running?
let waitingForSpace = true;  // Waiting for user to press space to start game

// Show initial message BEFORE starting music
function drawStartPrompt() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "24px monospace";
  ctx.fillStyle = "white";

  const cakeLines = cakeArt.split('\n');
    ctx.font = "16px monospace";
    ctx.fillStyle = "white";

    cakeLines.forEach((line, i) => {
    ctx.fillText(line, 280, 80 + i * 20); // Adjust y-spacing as needed
});
  
  ctx.fillText("Press [SPACE] to start", 270, 280);
}

// Animate the typing messages after space pressed
function animateText() {
  if (!animationRunning) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.font = "20px monospace";
  ctx.fillStyle = "white";

  // Reveal line 1
  let partial1 = intro1.substring(0, Math.floor(index1));
  ctx.fillText(partial1, 50, 50);

  if (index1 < intro1.length) {
      index1 += 0.3;
  }

  // Reveal line 2
  let partial2 = intro2.substring(0, Math.floor(index2));
  ctx.fillText(partial2, 50, 80);

  if (index1 >= intro1.length && index2 < intro2.length) {
      index2 += 0.3;
  }

  // Reveal line 3
  let partial3 = intro3.substring(0, Math.floor(index3));
  ctx.fillText(partial3, 50, 110);

  if (index2 >= intro2.length && index3 < intro3.length) {
      index3 += 0.3;
  }

  // Wavy animation for line 4 (after all 3 typed out)
  if (index3 >= intro3.length) {
      for (let i = 0; i < intro4.length; i++) {
          let char = intro4[i];
          let x = 230 + i * 12;
          let y = 280 + Math.sin(time + i * 0.3) * 10;
          ctx.fillText(char, x, y);
      }
      time += 0.05;
  }

  requestAnimationFrame(animateText);
}

// Initial draw on load:
drawStartPrompt();

function introKeyHandler(e) {
  if (e.code === "Space") {
    if (!musicStarted) {
      // Start music on user interaction
      introMusic.play().catch(err => console.log("Audio play error:", err));
      musicStarted = true;

      // Start animations after starting music
      animationRunning = true;
      waitingForSpace = false;
      animateText();
    } else {
      // If music already playing, start the actual game
      startGame();
    }
  }
}

document.addEventListener("keydown", introKeyHandler);

function startGame() {
  // stop intro from listening to space anymore
  document.removeEventListener("keydown", introKeyHandler);

  animationRunning = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "lime";
  ctx.font = "24px monospace";
  ctx.fillText("Game is starting...", 300, 300);

  setTimeout(() => {
    showMainMenu(); // hand off to game.js
  }, 2000);
}
