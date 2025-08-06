const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;
let snake = [{ x: 9 * box, y: 10 * box }];
let direction = null;

let food = {
  x: Math.floor(Math.random() * (canvas.width / box)) * box,
  y: Math.floor(Math.random() * (canvas.height / box)) * box
};

const foodImg = new Image();
foodImg.src = "ethos-logo.png";

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  else if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

function changeDirection(dir) {
  if (dir === "up" && direction !== "DOWN") direction = "UP";
  else if (dir === "down" && direction !== "UP") direction = "DOWN";
  else if (dir === "left" && direction !== "RIGHT") direction = "LEFT";
  else if (dir === "right" && direction !== "LEFT") direction = "RIGHT";
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "#00ffd0" : "#009980";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }
  
  ctx.drawImage(foodImg, food.x, food.y, box, box);
  
  let head = { x: snake[0].x, y: snake[0].y };
  
  if (direction === "UP") head.y -= box;
  else if (direction === "DOWN") head.y += box;
  else if (direction === "LEFT") head.x -= box;
  else if (direction === "RIGHT") head.x += box;
  
  // Tanpa dinding (wrap around)
  if (head.x < 0) head.x = canvas.width - box;
  if (head.x >= canvas.width) head.x = 0;
  if (head.y < 0) head.y = canvas.height - box;
  if (head.y >= canvas.height) head.y = 0;
  
  // Makan makanan
  if (head.x === food.x && head.y === food.y) {
    food = {
      x: Math.floor(Math.random() * (canvas.width / box)) * box,
      y: Math.floor(Math.random() * (canvas.height / box)) * box
    };
  } else {
    snake.pop();
  }
  
  // Tabrakan dengan diri sendiri
  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      clearInterval(game);
      alert("Game Over");
    }
  }
  
  snake.unshift(head);
}

const game = setInterval(draw, 120);