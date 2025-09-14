let currentAnimationId = null; // track the active requestAnimationFrame

let arrowFrames = [];
let currentFrameIndex = 0;
let frameTimer = 0;
let frameInterval = 200; // ms
let lastTime = 0;
let imagesLoaded = 0;
let bg = "bg";
let bones_index = 0;

let hugCounter = 0;

let noteOneEarned = false;
let noteTwoEarned = false;
let gameState = "mainMenu"; // track where we are
//switch your locations 
document.addEventListener("keydown", (e) => {

    //main menu complete 
    if (gameState === "mainMenu" && e.key === "ArrowUp") {
        console.log("Up arrow pressed! Moving on...");
        showHall();
    } 
    // hall left and back to main menu complete, right not done
    else if (gameState === "hall" && e.key === "ArrowDown") {
        console.log("Down arrow pressed! Back to menu...");
        showMainMenu();
    }
    else if (gameState === "hall" && e.key === "ArrowLeft") {
        console.log("Left arrow pressed! Moving to stairwell...");
        showStairWellOne();
    } else if (gameState === "hallFour" && e.key === "ArrowDown") {
        console.log("Down arrow pressed! Moving to hall 1...");
        showHall();
    } else if (gameState === "hallFour" && e.key === "ArrowUp") {
        console.log("Up arrow pressed! Checking to see where to go...");
        if (noteOneEarned == true && noteTwoEarned == true) {
            showLounge();
        } else {
            showWarning(); 
        }
    } else if (gameState === "warning" && e.key === "ArrowUp") {
        console.log("Up arrow pressed! Checking to see where to go...");
        if (noteOneEarned == true && noteTwoEarned == true) {
            showLounge();
        } else {
            showWarning(); 
        }
    }  else if (gameState === "lounge" && e.key === "ArrowDown") {
        console.log("Down arrow pressed! Checking to see where to go...");
       showFourthHall();
    } else if (gameState === "lounge" && e.key === "ArrowUp") {
        console.log("Up arrow pressed! Blow out the candles");
       showCandles();
    } else if (gameState === "candles" && e.code === "Space") {
        console.log("Blow candles");
       blowCandles();
    } 
    
    
    
    
    
    
    
    
    else if (gameState === "warning" && e.key === "ArrowDown") {
        console.log("Down arrow pressed! Going back to hall");
        showHall();

    } else if (gameState === "hall" && e.key === "ArrowRight") {
        console.log("Left arrow pressed! Moving to hallwayFour...");
        showFourthHall();
    }
    //stairwell for floor 1 going back and up complete 
    else if (gameState === "stairOne" && e.key === "ArrowDown") {
        console.log("Down arrow pressed! Back to hall...");
        showHall();
    }
    else if (gameState === "stairOne" && e.key === "ArrowUp") {
        console.log("Up arrow pressed! Next stairwell...");
         showStairWellTwo();

    //stairwell 2 going up, left, back down 
    } else if (gameState === "stairTwo" && e.key === "ArrowDown") {
        console.log("Down arrow pressed! Next stairwell...");
         showStairWellOne();
    } else if (gameState === "stairTwo" && e.key === "ArrowUp") {
        console.log("Up arrow pressed! Next hall...");
         showSecondHall();
    } else if (gameState === "stairTwo" && e.key === "ArrowLeft") {
        console.log("Left arrow pressed! Next hall...");
         showStairWellThree();
    } else if (gameState === "stairThree" && e.key === "ArrowDown") {
        console.log("Down arrow pressed! Back downstairs to 2");
         showStairWellTwo();
    } else if (gameState === "stairThree" && e.key === "ArrowUp") {
        console.log("Up arrow pressed! Head to hall 3");
         showThirdHall();
    } else if (gameState === "hallTwo" && e.key === "ArrowUp") {
        console.log("Up arrow pressed! To Parto's Room...");
         showPartoRoom();
    } else if (gameState === "hallTwo" && e.key === "ArrowRight") {
        console.log("Right arrow pressed! To stairwell 2...");
         showStairWellTwo();
    } else if (gameState === "partoRoom" && e.key === "ArrowLeft") {
        console.log("Left arrow pressed! To Hall 2");
         showSecondHall();
    } else if (gameState === "partoRoom" && e.code === "Space") {
        console.log("Space pressed! Give a hug");
        
         showFirstHug();
    } else if (gameState === "hugOne" && e.code === "Space") {
        console.log("Space pressed! Give a hug");
         showSecondHug();
         
    } else if (gameState === "hugTwo" && e.code === "Space") {
        console.log("Space pressed! Give a hug");
         showSecondHug();
       //updated for error   
    } else if (gameState === "hugTwo" && e.key === "ArrowLeft") {
        console.log("Go back to halltwo");
         showSecondHall();
         
    }else if (gameState === "hugOne" && e.key === "ArrowLeft") {
        console.log("Left arrow pressed! To Hall 2");
         showSecondHall();
    } else if (gameState === "noteOne" && e.code === "Space") {
        console.log("Space pressed! to transition hug");
         showTransitionHug();
    } else if (gameState === "hugTransition" && e.code === "Space") {
        console.log("Space pressed! to second hug");
         showSecondHug();
    } else if (gameState === "hugTransition" && e.key === "ArrowLeft") {
        console.log("Left arrow pressed! to second hall");
         showSecondHall();
    } else if (gameState === "hallThree" && e.key === "ArrowRight") {
        console.log("Right arrow pressed! to third staircase");
         showStairWellThree();
    } else if (gameState === "hallThree" && e.key === "ArrowUp") {
        console.log("Up arrow pressed! to BONES");
        showBones2();
        //make if statement on if bones_index reaches the end, reset index
        // and change gamestate to hall 3
    } else if (gameState === "bones1" && e.code === "Space") {
        console.log("Up arrow pressed! to BONES dialogue 2");
        showBones2();
        //make if statement on if bones_index reaches the end, reset index
        // and change gamestate to hall 3
    } else if (gameState === "bones2" && e.code === "Space") {
        console.log("Up arrow pressed! to BONES dialogue 3");
        showBones3();
        //make if statement on if bones_index reaches the end, reset index
        // and change gamestate to hall 3
    } else if (gameState === "bones3" && e.code === "Space") {
        console.log("Up arrow pressed! to BONES dialogue 4");
        showBones4();
        //make if statement on if bones_index reaches the end, reset index
        // and change gamestate to hall 3
    } else if (gameState === "bones4" && e.code === "Space") {
        console.log("Up arrow pressed! to BONES dialogue 5");
        showBones5();
        //make if statement on if bones_index reaches the end, reset index
        // and change gamestate to hall 3
    } else if (gameState === "bones5" && e.code === "Space") {
        console.log("Up arrow pressed! to BONES dialogue 6");
        showBones6();
        //make if statement on if bones_index reaches the end, reset index
        // and change gamestate to hall 3
    } else if (gameState === "bones6" && (e.key === "1" || e.key === "2")) {
        console.log("Wrong answer :(");
        showBonesDissapointment();
        //make if statement on if bones_index reaches the end, reset index
        // and change gamestate to hall 3
    } else if (gameState === "bonesSad" && e.code === "Space") {
        console.log("Wrong answer :(");
        showBones6();
        //make if statement on if bones_index reaches the end, reset index
        // and change gamestate to hall 3
    } else if (gameState === "bones6" && e.key === "3" ) {
        console.log("Yay! Correct answer");
        showBones7();
        //make if statement on if bones_index reaches the end, reset index
        // and change gamestate to hall 3
    } else if (gameState === "bones7" && e.code === "Space" ) {
        console.log("Show note 2");
        showNoteTwo();
        //make if statement on if bones_index reaches the end, reset index
        // and change gamestate to hall 3
    } else if (gameState === "noteTwo" && e.code === "Space" ) {
        console.log("Back to hallway");
        showThirdHall();
        //make if statement on if bones_index reaches the end, reset index
        // and change gamestate to hall 3
    }
});

function loadArrowFrames(background, frames, callback) {
    imagesLoaded = 0; // reset before loading
    arrowFrames = []; // also reset so we don't stack extra images

    for (let i = 1; i <= frames; i++) {
        let img = new Image();
        img.src = `assets/${background}_arrow_${i}.png`;
        img.onload = () => {
            imagesLoaded++;
            if (imagesLoaded === frames) {
                callback(); // all frames are ready
            }
        };

        img.onerror = () => {
            console.error(`❌ Failed to load: assets/${background}_arrow_${i}.png`);
        };
        arrowFrames.push(img);
    }
}

function drawArrowAnimation(ctx, timestamp) {
    let deltaTime = timestamp - lastTime;
    lastTime = timestamp;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    frameTimer += deltaTime;
    if (frameTimer >= frameInterval) {
        currentFrameIndex = (currentFrameIndex + 1) % arrowFrames.length;
        frameTimer = 0;
    }

    ctx.drawImage(arrowFrames[currentFrameIndex], 0, 0, canvas.width, canvas.height);

    currentAnimationId = requestAnimationFrame((t) => drawArrowAnimation(ctx, t));
}

function showMainMenu() {
//     // adding text
// ctx.font = "24px monospace";
// ctx.fillStyle = "white";
// ctx.fillText("Welcome to your game! Press up arrow to move to the next area :D", 270, 280);
gameState = "mainMenu"
playDoorSound()

 if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

    
}

function showHall() {
    gameState = "hall"
    playDoorSound()
    let bg = "hall"
    
 if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showStairWellOne() {
    gameState = "stairOne"
    playDoorSound()

 if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "stairOne"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showStairWellTwo() {
    gameState = "stairTwo"
    playDoorSound()

     if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "stairTwo"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showSecondHall() {
    gameState = "hallTwo"
    playDoorSound()

 if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "hallsTwo"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showPartoRoom() {
    hugCounter = 0;
    gameState = "partoRoom"
    playDoorSound()

 if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "partoRoom"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showFirstHug() {
    gameState = "hugOne"

 if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    
     // First play the one-time animation (20 frames)
    playOneTimeAnimation("Animated", 58, () => {
        // When done, start the looping animation
        loadArrowFrames("hugOne", 7, () => {
            requestAnimationFrame((t) => {
                lastTime = t;
                drawArrowAnimation(ctx, t);
            });
        });
    });
}

function showSecondHug() {
    gameState = "hugTwo"
hugCounter++;
 if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    
     // First play the one-time animation (20 frames)
    playOneTimeAnimation("SecondHug", 27, () => {
        // When done, start the looping animation
            if (hugCounter === 2) {
        showNoteOne();
            } else {
        loadArrowFrames("hugOne", 7, () => {
            requestAnimationFrame((t) => {
                lastTime = t;
                drawArrowAnimation(ctx, t);
            });
        });
    }
    });
}

function showTransitionHug() {
    gameState = "hugTransition"
    

 if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "hugOne"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showNoteOne() {
gameState = "noteOne"
playNoteSound()
noteOneEarned = true;
    if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }
    let bg = "noteOne"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });
}


function showNoteTwo() {
gameState = "noteTwo"
playNoteSound()
noteTwoEarned = true;

    if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }
    let bg = "noteTwo"
loadArrowFrames(bg, 5, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });
}

function showStairWellThree () {
gameState = "stairThree"
    playDoorSound()

     if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "stairThree"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });
}

function showThirdHall () {
gameState = "hallThree"
    playDoorSound()

     if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "hallThree"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });
}


function showBones1 () {
    gameState = "bones1"
playBonesSound();
//display bones image
if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "bones1"
loadArrowFrames(bg, 5, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showBones2 () {
    gameState = "bones2"
playBonesSound();
//display bones image
if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "bones2"
loadArrowFrames(bg, 5, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showBones3 () {
    gameState = "bones3"
playBonesSound();
//display bones image
if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "bones3"
loadArrowFrames(bg, 5, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showBones4 () {
    gameState = "bones4"
playBonesSound();
//display bones image
if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "bones4"
loadArrowFrames(bg, 5, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}
function showBones5 () {
    gameState = "bones5"
playBonesSound();
//display bones image
if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "bones5"
loadArrowFrames(bg, 5, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showBones6 () {
    gameState = "bones6"
playBonesSound();
//display bones image
if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "bones6"
loadArrowFrames(bg, 5, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showBones7 () {
    gameState = "bones7"
playCorrectSound();
//display bones image
if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "bones7"
loadArrowFrames(bg, 5, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showBonesDissapointment () {
    gameState = "bonesSad"
playBonesSad();
//display bones image
if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "bonesSad"
loadArrowFrames(bg, 5, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });

}

function showFourthHall () {
gameState = "hallFour"
    playDoorSound()

     if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "hallFour"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });
}

function showWarning () {
gameState = "warning"
    playLockedSound()

     if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "warning"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });
}

function showLounge () {
gameState = "lounge"
    playKeySound()

     if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "lounge"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });
}

function showCandles () {
    gameState = "candles"
    playSitSound();

    if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let bg = "candles"
loadArrowFrames(bg, 7, () => {
        requestAnimationFrame((t) => {
            lastTime = t;
            drawArrowAnimation(ctx, t);
        });
    });
}

function blowCandles () {
    // First play the one-time animation (20 frames)

    playBlowCandles();
    playOneTimeAnimation("blow", 12, () => {
        // When done, start the looping animation
        loadArrowFrames("happy", 7, () => {
            requestAnimationFrame((t) => {
                lastTime = t;
                drawArrowAnimation(ctx, t);
            });
        });
    });
}

function playDoorSound() {
    const door = document.getElementById("doorSound");
    door.pause();       // stop if it was already playing
    door.currentTime = 0; 
    door.play();
}

function playSitSound() {
    const door = document.getElementById("sit");
    door.pause();       // stop if it was already playing
    door.currentTime = 0; 
    door.play();
}

function playNoteSound() {
    const note = document.getElementById("paperSound");
    note.pause();       // stop if it was already playing
    note.currentTime = 0; 
    note.play();
}

function playBonesSound() {
    const note = document.getElementById("bonesSound");
    note.pause();       // stop if it was already playing
    note.currentTime = 0; 
    note.play();
}

function playBonesSad() {
    const note = document.getElementById("bonesSad");
    note.pause();       // stop if it was already playing
    note.currentTime = 0; 
    note.play();
}

function playLockedSound() {
    const note = document.getElementById("lockedSound");
    note.pause();       // stop if it was already playing
    note.currentTime = 0; 
    note.play();
}

function playKeySound() {
    const note = document.getElementById("keys");
    note.pause();       // stop if it was already playing
    note.currentTime = 0; 
    note.play();
}

function playCorrectSound() {
    const note = document.getElementById("correct");
    note.pause();       // stop if it was already playing
    note.currentTime = 0; 
    note.play();
}

function playBlowCandles() {
    const note = document.getElementById("blow");
    note.pause();       // stop if it was already playing
    note.currentTime = 0; 
    note.play();
}

function playOneTimeAnimation(background, frameCount, callback) {
    // cancel any existing loop first
    if (currentAnimationId) {
        cancelAnimationFrame(currentAnimationId);
        currentAnimationId = null;
    }

    let frames = [];
    let loaded = 0;
    let currentFrame = 0;
    let frameTimer = 0;
    let frameInterval = 120;
    let localLastTime = 0;

    for (let i = 1; i <= frameCount; i++) {
        let img = new Image();
        img.src = `hug/${background} ${i}.png`;
        img.onload = () => {
            loaded++;
            if (loaded === frameCount) {
                currentAnimationId = requestAnimationFrame((t) => {
                    localLastTime = t;
                    draw(t);
                });
            }
        };
        frames.push(img);
    }

    function draw(timestamp) {
        let delta = timestamp - localLastTime;
        localLastTime = timestamp;

        frameTimer += delta;
        if (frameTimer >= frameInterval) {
            currentFrame++;
            frameTimer = 0;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(frames[Math.min(currentFrame, frames.length - 1)], 0, 0, canvas.width, canvas.height);

        if (currentFrame < frames.length - 1) {
            currentAnimationId = requestAnimationFrame(draw);
        } else {
            if (callback) callback();
        }
    }
}