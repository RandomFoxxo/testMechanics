import { WINDOW_WIDTH, WINDOW_HEIGHT } from "./Constants.js";
import { Player } from './Player.js';


const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');



function resizeCanvas(){
    const RATIO = 16/9;
  
    let w, h;

    const MARGIN = 5;
    const AVAILABLE_WIDTH = window.innerWidth - MARGIN * 2;
    const AVAILABLE_HEIGHT = window.innerHeight - MARGIN * 2;

    if(AVAILABLE_WIDTH/AVAILABLE_HEIGHT > RATIO) {
        h = AVAILABLE_HEIGHT;
        w = h * RATIO;
    } else {
        w = AVAILABLE_WIDTH;
        h = w / RATIO;
    }

    canvas.width = WINDOW_WIDTH;
    canvas.height = WINDOW_HEIGHT;

    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvas.style.margin = `${MARGIN}px`;
}
resizeCanvas();
window.addEventListener("resize", () => {
  resizeCanvas();
})




let lastTime = performance.now();

const player = new Player();

function gameLoop(timestamp) {
  const rawDt = (timestamp - lastTime) / 1000;
  const dt = Math.min(Math.max(rawDt, 0), 0.05);
  lastTime = timestamp;

  

  ctx.fillStyle = "#341539";
  ctx.fillRect(0, 0, WINDOW_WIDTH, WINDOW_HEIGHT);

  player.draw(ctx);
  player.update(dt);
  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);