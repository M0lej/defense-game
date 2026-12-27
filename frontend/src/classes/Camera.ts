import type Player from "./Player";
import type Map from "./GameMap";
import Transform from "./Transform";

export default class Camera {
  transform = new Transform();
  currentTarget: Player | null;

  constructor(target: Player | null, x?: number, y?: number) {
    this.transform.position.x = x ?? this.transform.position.x;
    this.transform.position.y = y ?? this.transform.position.y;
    this.currentTarget = target;
  }
  move(map: Map, ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
    map.draw(this.transform, ctx, canvas);
  }
  followTarget(
    map: Map,
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
  ) {
    if (!this.currentTarget) return;
    this.transform.position.x = this.currentTarget.transform.position.x;
    this.transform.position.y = this.currentTarget.transform.position.y;

    this.move(map, ctx, canvas);
  }
}
