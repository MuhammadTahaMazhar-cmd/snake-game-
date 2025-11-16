const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;
let snake = [{ x: 10*box, y: 10*box }];
let direction = "RIGHT";
let score = 0;
let speed = 3;

// Food object
let food = generateFood();

// Speed control
const speedSlider = document.getElementById("speedSlider");
const speedValue = document.getElementById("speedValue");

speedSlider.addEventListener("input", () => {
  speed = parseInt(speedSlider.value);
  speedValue.innerText = speed;
});

// Arrow keys
document.addEventListener("keydown", changeDirection);
function changeDirection(e){
  if(e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if(e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if(e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  if(e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
}

// Generate random food inside canvas
function generateFood(){
  return {
    x: Math.floor(Math.random() * (canvas.width/box)) * box,
    y: Math.floor(Math.random() * (canvas.height/box)) * box
  };
}

// Draw game
function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // Draw snake segments
  snake.forEach((segment, index) => {
    ctx.fillStyle = index===0 ? "#2e8b57" : "#66cdaa";
    ctx.beginPath();
    ctx.arc(segment.x + box/2, segment.y + box/2, box/2, 0, Math.PI*2);
    ctx.fill();
  });

  // Draw food (seed)
  ctx.fillStyle = "orange";
  ctx.beginPath();
  ctx.arc(food.x + box/2, food.y + box/2, box/2, 0, Math.PI*2);
  ctx.fill();

  // Move snake
  let headX = snake[0].x;
  let headY = snake[0].y;

  if(direction==="LEFT") headX -= box;
  if(direction==="UP") headY -= box;
  if(direction==="RIGHT") headX += box;
  if(direction==="DOWN") headY += box;

  // Eat food
  if(headX === food.x && headY === food.y){
    score++;
    document.getElementById("score").innerText = score;
    food = generateFood();
  } else {
    snake.pop(); // remove tail
  }

  // Add new head
  let newHead = { x: headX, y: headY };

  // Collision with self
  if(collision(newHead, snake)){
    clearInterval(game);
    alert("Game Over! Score: " + score);
    return;
  }

  // Keep snake inside canvas (do not allow outside)
  if(headX < 0) newHead.x = 0;
  if(headX >= canvas.width) newHead.x = canvas.width - box;
  if(headY < 0) newHead.y = 0;
  if(headY >= canvas.height) newHead.y = canvas.height - box;

  snake.unshift(newHead);
}

// Collision detection
function collision(head, array){
  for(let i=0; i<array.length; i++){
    if(head.x === array[i].x && head.y === array[i].y){
      return true;
    }
  }
  return false;
}

// Restart button
document.getElementById("restartBtn").addEventListener("click", () => {
  snake = [{ x: 10*box, y: 10*box }];
  direction = "RIGHT";
  score = 0;
  document.getElementById("score").innerText = score;
  food = generateFood();
  clearInterval(game);
  game = setInterval(draw, 200 - speed*15);
});

// Game interval
let game = setInterval(() => draw(), 200 - speed*15);

// Adjust interval on speed change
speedSlider.addEventListener("input", () => {
  clearInterval(game);
  game = setInterval(() => draw(), 200 - speed*15);
});
