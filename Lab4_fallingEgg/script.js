let gameState = {
  isEggFalling: false,
  eggElement: null,
  animationId: null,
  caught: 0,
  broken: 0,
};

const gameContainer = document.getElementById("gameContainer");
const basketLeft = document.getElementById("basketLeft");
const basketRight = document.getElementById("basketRight");
const dropBtn = document.getElementById("dropBtn");
const resetBtn = document.getElementById("resetBtn");

let basketPositions = { left: 30, right: 30 };

// Move basket function
function moveBasket(basket) {
  const isLeft = basket === basketLeft;
  const step = 40;
  const maxPos = 320;

  if (isLeft) {
    basketPositions.left =
      basketPositions.left >= maxPos ? 30 : basketPositions.left + step;
    basket.style.left = basketPositions.left + "px";
  } else {
    basketPositions.right =
      basketPositions.right >= maxPos ? 30 : basketPositions.right + step;
    basket.style.right = basketPositions.right + "px";
  }

  basket.classList.add("bounce");
  setTimeout(() => basket.classList.remove("bounce"), 300);
}

// Event listeners
basketLeft.addEventListener("click", () => moveBasket(basketLeft));
basketRight.addEventListener("click", () => moveBasket(basketRight));
dropBtn.addEventListener("click", dropEgg);
resetBtn.addEventListener("click", resetGame);

// Keyboard controls
document.addEventListener("keydown", (e) => {
  if (e.key === " " && !gameState.isEggFalling) dropEgg();
  if (e.key === "a" || e.key === "A") moveBasket(basketLeft);
  if (e.key === "d" || e.key === "D") moveBasket(basketRight);
});

function dropEgg() {
  if (gameState.isEggFalling) return;

  gameState.isEggFalling = true;
  dropBtn.disabled = true;

  const egg = document.createElement("div");
  egg.className = "egg";
  egg.innerHTML = "🥚";
  egg.style.left = Math.random() * 360 + "px";
  egg.style.top = "10px";

  gameContainer.appendChild(egg);
  gameState.eggElement = egg;

  let position = 10;

  function fall() {
    position += 2;
    egg.style.top = position + "px";

    // Check basket collision
    if (checkCollision(egg, basketLeft) || checkCollision(egg, basketRight)) {
      catchEgg();
      return;
    }

    // Check ground collision
    if (position >= 250) {
      breakEgg();
      return;
    }

    gameState.animationId = requestAnimationFrame(fall);
  }

  gameState.animationId = requestAnimationFrame(fall);
}

function checkCollision(egg, basket) {
  const eggRect = egg.getBoundingClientRect();
  const basketRect = basket.getBoundingClientRect();

  return (
    eggRect.bottom >= basketRect.top &&
    eggRect.right >= basketRect.left &&
    eggRect.left <= basketRect.right
  );
}

function catchEgg() {
  cancelAnimationFrame(gameState.animationId);

  gameState.eggElement.classList.add("fade-out");
  setTimeout(() => {
    if (gameState.eggElement) {
      gameState.eggElement.remove();
    }
  }, 200);

  gameState.caught++;
  document.getElementById("caught").textContent = gameState.caught;
  resetEggState();
}

function breakEgg() {
  cancelAnimationFrame(gameState.animationId);

  gameState.eggElement.innerHTML = "🍳";
  gameState.eggElement.className = "fried-egg";
  gameState.eggElement.style.bottom = "10px";
  gameState.eggElement.style.top = "auto";

  gameState.broken++;
  document.getElementById("broken").textContent = gameState.broken;
  resetEggState();
}

function resetEggState() {
  gameState.isEggFalling = false;
  gameState.eggElement = null;
  gameState.animationId = null;
  dropBtn.disabled = false;
}

function resetGame() {
  if (gameState.animationId) cancelAnimationFrame(gameState.animationId);

  gameContainer
    .querySelectorAll(".egg, .fried-egg")
    .forEach((egg) => egg.remove());

  gameState.caught = 0;
  gameState.broken = 0;
  basketPositions = { left: 30, right: 30 };

  basketLeft.style.left = "30px";
  basketRight.style.right = "30px";

  document.getElementById("caught").textContent = "0";
  document.getElementById("broken").textContent = "0";

  resetEggState();
}
