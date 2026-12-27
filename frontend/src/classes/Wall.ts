import GameObject, { type Bounds } from "./GameObject";
import { Orientation } from "./Transform";
import type Transform from "./Transform";
import { grid_size } from "./Chunk";

const wall_width = grid_size;

export default class Wall extends GameObject {
  length = 0;
  constructor(
    length: number,
    gridX: number,
    gridY: number,
    orientation?: Orientation,
  ) {
    super(gridX, gridY, orientation);
    this.length = length * grid_size;
  }
  addChunkKey(chunkKey: string): void {
    if (!this.chunkKeys.has(chunkKey)) {
      this.chunkKeys.add(chunkKey);
    }
  }
  draw(transform: Transform, ctx: CanvasRenderingContext2D) {
    const size1 = this.transform.isHorizontal() ? wall_width : this.length;
    const size2 = this.transform.isHorizontal() ? this.length : wall_width;

    ctx.beginPath();
    ctx.fillStyle = "rgba(255, 0, 0, 1)";
    ctx.fillRect(
      this.transform.position.x - transform.position.x,
      this.transform.position.y - transform.position.y,
      size1,
      size2,
    );
    ctx.fill();
    ctx.closePath();
  }

  getCollisionBounds(): Bounds {
    const { x, y } = this.transform.position;
    const size1 = this.transform.isHorizontal() ? wall_width : this.length;
    const size2 = this.transform.isHorizontal() ? this.length : wall_width;

    return {
      left: x,
      top: y,
      right: x + size1,
      bottom: y + size2,
    };
  }
}
