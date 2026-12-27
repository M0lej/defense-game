import type Map from "./GameMap";
import type { Bounds } from "./GameObject";
import Transform from "./Transform";

export default class Player {
  transform = new Transform();
  speed = 300;
  isTarget = true;
  hitBoxSize = 20;

  constructor(x?: number, y?: number, speed?: number) {
    this.transform.position.x = x ?? this.transform.position.x;
    this.transform.position.y = y ?? this.transform.position.y;
    this.speed = speed ?? this.speed;
  }
  move(map: Map, x: number, y: number) {
    const nextX = this.transform.position.x + x;
    if (
      !map.isOutOfBounds(
        this.getCollisionBoundsAt(nextX, this.transform.position.y),
      ).x
    ) {
      this.transform.position.x = nextX;
    }

    const nextY = this.transform.position.y + y;
    if (
      !map.isOutOfBounds(
        this.getCollisionBoundsAt(this.transform.position.x, nextY),
      ).y
    ) {
      this.transform.position.y = nextY;
    }
  }

  draw(
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    cameraX: number,
    cameraY: number,
  ) {
    ctx.beginPath();

    let screenX = this.transform.position.x - cameraX + canvas.width / 2;
    let screenY = this.transform.position.y - cameraY + canvas.height / 2;

    if (this.isTarget) {
      screenX = canvas.width / 2;
      screenY = canvas.height / 2;
    }

    ctx.rect(
      screenX - this.hitBoxSize,
      screenY - this.hitBoxSize,
      this.hitBoxSize * 2,
      this.hitBoxSize * 2,
    );
    ctx.fillStyle = "#3b82f6";
    ctx.fill();
    ctx.closePath();
  }

  getCollisionBounds(): Bounds {
    const { x, y } = this.transform.position;

    return {
      left: x - this.hitBoxSize,
      top: y - this.hitBoxSize,
      right: x + this.hitBoxSize,
      bottom: y + this.hitBoxSize,
    };
  }

  private getCollisionBoundsAt(x: number, y: number): Bounds {
    return {
      left: x - this.hitBoxSize,
      top: y - this.hitBoxSize,
      right: x + this.hitBoxSize,
      bottom: y + this.hitBoxSize,
    };
  }
}
