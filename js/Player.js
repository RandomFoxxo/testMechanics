import { WINDOW_WIDTH, WINDOW_HEIGHT } from "./Constants.js";

export class Player {
    constructor(){
        this.size = {
            width: 32,
            height: 32
        }

        this.position = {
            x: (WINDOW_WIDTH - this.size.width) / 82,
            y: (WINDOW_HEIGHT - this.size.height) / 2
        }

        this.speed = 300;
        this.velocity = 0;
        this.gravity = 1000;

        this.keys = {};
        this.isHeld = false;

        this.movementInput();
    }

    movementInput() {
        window.addEventListener("keydown", (e) => {
            this.keys[e.key.toLowerCase()] = true;
        })

        window.addEventListener("keyup", (e) => {
            this.keys[e.key.toLowerCase()] = false;
        })

        window.addEventListener("pointerdown", () => {
            this.isHeld = true;
        })

        window.addEventListener("pointerup", () => {
            this.isHeld = false;
        })

    }

    draw(ctx) {
        ctx.fillStyle = 'maroon';
        ctx.fillRect(this.position.x, this.position.y, this.size.width, this.size.height);
    }

    update(dt){
        if (this.position.y + this.size.height > WINDOW_HEIGHT) {
            this.position.y = WINDOW_HEIGHT - this.size.height;
        }
        if (this.position.y < 0) {
            this.position.y = 0;
        }

        if (this.keys[" "] || this.isHeld) {
            this.position.y -= this.gravity * dt;
        } else {
            this.position.y += this.speed * dt;
        }

        
    }
}
